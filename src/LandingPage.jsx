import { useEffect, useState } from 'react'
import homePageImg from './Images/home_page.png'
import historyPageImg from './Images/history_page.png'
import historyPage2Img from './Images/history_page_2.png'
import trajectoryVideo from './Images/trajectory_video.mov'
import demoVideo from './Images/video_1.mov'
import thesisPdf from './Images/document.pdf'

const FRONTEND_REPO = 'https://github.com/ahsantayyab/Vechile_Reidentification_FYP_Frontend'
const BACKEND_REPO = 'https://github.com/ahsantayyab/Vechile_Reidentification_FYP_Backend'

function useRevealOnScroll() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in')
            io.unobserve(e.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    )
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

function Corners() {
  return (
    <>
      <span className="cnr tl"></span>
      <span className="cnr tr"></span>
      <span className="cnr bl"></span>
      <span className="cnr br"></span>
    </>
  )
}

function VideoModal({ src, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div className="video-modal-overlay" onClick={onClose}>
      <div className="video-modal" onClick={(e) => e.stopPropagation()}>
        <button className="video-modal-close" onClick={onClose} aria-label="Close video">
          Close ✕
        </button>
        <video src={src} controls autoPlay playsInline />
      </div>
    </div>
  )
}

export default function LandingPage() {
  useRevealOnScroll()
  const [demoOpen, setDemoOpen] = useState(false)

  return (
    <>
      {/* NAV */}
      <nav className="nav">
        <div className="nav-in">
          <div className="brand">
            <span className="dot"></span>VEHICLE&nbsp;Re-ID · FYP&nbsp;2026
          </div>
          <div className="nav-links">
            <a href="#overview">Overview</a>
            <a href="#results">Results</a>
            <a href="#pipeline">Pipeline</a>
            <a href="#method">Method</a>
            <a href="#team">Team</a>
          </div>
          <a className="nav-cta" href={thesisPdf} target="_blank" rel="noopener noreferrer">
            Read Thesis ↗
          </a>
        </div>
      </nav>

      {/* HERO */}
      <header className="hero">
        <div className="wrap hero-grid">
          <div className="reveal in">
            <span className="eyebrow">Final Year Project · Computer Vision</span>
            <h1>
              Deep Learning
              <br />
              Vehicle <span className="hl">Re-Identification</span>
              <br />
              for Surveillance
            </h1>
            <p className="hero-sub">
              Tracking one vehicle across non-overlapping cameras by fusing deep visual features,
              number-plate recognition, and real road-path trajectories.
            </p>

            <div className="authors">
              <div className="author">
                <div className="name">Muhammad Ahsan Tayyab</div>
                <div className="reg">22-ARID-816</div>
              </div>
              
            </div>

            <div className="meta-line">
              Supervisor &nbsp;·&nbsp; <b>Dr. Noureen Zafar</b>
              <br />
              University Institute of Information Technology
              <br />
              <b>PMAS-Arid Agriculture University Rawalpindi</b> · 2026
            </div>

            <div className="hero-btns">
              <a className="btn btn-primary" href={FRONTEND_REPO} target="_blank" rel="noopener noreferrer">
                Frontend Code ↗
              </a>
              <a className="btn btn-primary" href={BACKEND_REPO} target="_blank" rel="noopener noreferrer">
                Backend Code ↗
              </a>
              <button className="btn btn-ghost" onClick={() => setDemoOpen(true)}>
                Live Demo ▶
              </button>
            </div>
          </div>

          {/* HERO VISUAL: cross-camera trace (pure SVG, no assets needed) */}
          <div className="hero-visual reveal in">
            <span
              className="detect-tag"
              style={{ position: 'absolute', top: '-11px', right: '16px', left: 'auto' }}
            >
              Cross-camera match
            </span>
            <div className="hv-head">
              <span>TRAJECTORY · CHB33661</span>
              <span className="live">
                <span className="pulse"></span>MATCHED
              </span>
            </div>
            <svg
              viewBox="0 0 520 340"
              width="100%"
              xmlns="http://www.w3.org/2000/svg"
              role="img"
              aria-label="Cross-camera vehicle trajectory diagram"
            >
              <defs>
                <pattern id="grid" width="26" height="26" patternUnits="userSpaceOnUse">
                  <path d="M26 0H0V26" fill="none" stroke="#E7EAEF" strokeWidth="1" />
                </pattern>
              </defs>
              <rect x="0" y="0" width="520" height="340" fill="url(#grid)" rx="8" />
              {/* road network */}
              <path
                d="M40 260 Q160 250 210 180 T420 90"
                fill="none"
                stroke="#D2D7DF"
                strokeWidth="10"
                strokeLinecap="round"
              />
              <path
                d="M110 300 L300 300 M300 300 L300 60 M300 200 L470 200"
                fill="none"
                stroke="#E4E7EC"
                strokeWidth="8"
                strokeLinecap="round"
              />
              {/* highlighted matched route */}
              <path
                className="route"
                d="M40 260 Q160 250 210 180 T420 90"
                fill="none"
                stroke="#2347C5"
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray="520"
              />
              {/* CAM 01 */}
              <g>
                <circle cx="40" cy="260" r="9" fill="#fff" stroke="#2347C5" strokeWidth="2.5" />
                <circle cx="40" cy="260" r="3" fill="#2347C5" />
                <text x="18" y="290" fontFamily="'JetBrains Mono',monospace" fontSize="11" fill="#576070">
                  CAM 01
                </text>
              </g>
              {/* CAM 02 */}
              <g>
                <circle cx="420" cy="90" r="9" fill="#fff" stroke="#2347C5" strokeWidth="2.5" />
                <circle cx="420" cy="90" r="3" fill="#2347C5" />
                <text x="400" y="72" fontFamily="'JetBrains Mono',monospace" fontSize="11" fill="#576070">
                  CAM 02
                </text>
              </g>
              {/* detected vehicle bounding box */}
              <g transform="translate(196,150)">
                <rect x="0" y="0" width="58" height="42" fill="none" stroke="#C9821F" strokeWidth="2" />
                <path
                  d="M0 0 h10 M0 0 v10 M58 0 h-10 M58 0 v10 M0 42 h10 M0 42 v-10 M58 42 h-10 M58 42 v-10"
                  stroke="#C9821F"
                  strokeWidth="4"
                  fill="none"
                />
                <rect x="0" y="-16" width="58" height="14" fill="#C9821F" />
                <text x="4" y="-5" fontFamily="'JetBrains Mono',monospace" fontSize="9" fill="#fff">
                  CAR 0.98
                </text>
                <rect x="14" y="18" width="30" height="9" fill="#0E1622" />
                <text x="16" y="25.5" fontFamily="'JetBrains Mono',monospace" fontSize="7" fill="#fff">
                  CHB33661
                </text>
              </g>
            </svg>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontFamily: 'var(--mono)',
                fontSize: '.66rem',
                color: 'var(--slate-2)',
                marginTop: '12px',
                letterSpacing: '.05em',
              }}
            >
              <span>OSRM ROAD PATH</span>
              <span>PLATE HARD-MATCH · 0.73</span>
            </div>
          </div>
        </div>
      </header>

      {/* METRICS BAND */}
      <section className="metrics" id="results">
        <div className="wrap">
          <div className="sec-head reveal">
            <span className="eyebrow">Benchmark · VeRi-776</span>
            <h2>FusionReID beats the TransReID baseline</h2>
            <p>
              Evaluated on 776 identities across 20 cameras — 1,678 query and 11,579 gallery images —
              under identical training conditions.
            </p>
          </div>
          <div className="m-grid">
            <div className="metric frame detect reveal">
              <Corners />
              <span className="detect-tag">Headline</span>
              <div className="val">91.36%</div>
              <div className="lab">Rank-1 Accuracy</div>
              <div className="delta">▲ +1.97 vs baseline</div>
            </div>
            <div className="metric reveal">
              <div className="val">65.77%</div>
              <div className="lab">mean Avg. Precision</div>
              <div className="delta">▲ +1.53 vs baseline</div>
            </div>
            <div className="metric reveal">
              <div className="val">96.13%</div>
              <div className="lab">Rank-5 Accuracy</div>
              <div className="delta">▲ +1.43 vs baseline</div>
            </div>
            <div className="metric reveal">
              <div className="val">100%</div>
              <div className="lab">Within-video Re-ID</div>
              <div className="delta">plate-anchored, real footage</div>
            </div>
          </div>
        </div>
      </section>

      {/* OVERVIEW / ABSTRACT */}
      <section id="overview">
        <div className="wrap two-col">
          <div className="reveal">
            <span className="eyebrow">Abstract</span>
            <p className="lead" style={{ marginTop: '18px' }}>
              A deployable surveillance system that answers a hard question:{' '}
              <em>where else did this vehicle go?</em>
            </p>
          </div>
          <div className="body-copy reveal">
            <p>
              Once a vehicle leaves one camera's view, tracing its reappearance across a network by
              hand is slow and error-prone. This project automates that trace end to end — from
              detection to an interpretable map route.
            </p>
            <p>
              The system fuses <b>three identity signals</b>: deep visual embeddings from a
              ResNet50-IBN + TransReID backbone, <b>number-plate recognition</b> used as a hard
              matching constraint when readable, and <b>geographic trajectory reconstruction</b>{' '}
              across GPS-pinned cameras.
            </p>
            <p>
              Unlike research-only models, it ships as a full-stack web application, so a
              non-technical operator can upload footage, pin a camera on a map, and read back a real
              driving route between sightings — turning re-identification into a practical,
              geospatial output.
            </p>
          </div>
        </div>
      </section>

      {/* PIPELINE */}
      <section id="pipeline">
        <div className="wrap">
          <div className="sec-head reveal">
            <span className="eyebrow">How it works</span>
            <h2>A four-stage pipeline</h2>
            <p>Each uploaded video flows through the same ordered path, from raw footage to a mapped trajectory.</p>
          </div>
          <div className="steps">
            <div className="step reveal">
              <div className="num">STAGE 01</div>
              <h3>Upload &amp; Pin</h3>
              <p>Operator uploads surveillance video and drops a GPS pin for the camera location on the map.</p>
              <div className="tags">
                <span className="chip">Next.js</span>
                <span className="chip">Leaflet</span>
              </div>
            </div>
            <div className="step reveal">
              <div className="num">STAGE 02</div>
              <h3>Detect</h3>
              <p>YOLOv8n scans sampled frames and boxes every vehicle — cars, vans, motorcycles.</p>
              <div className="tags">
                <span className="chip">YOLOv8n</span>
                <span className="chip">≥25 FPS</span>
              </div>
            </div>
            <div className="step reveal">
              <div className="num">STAGE 03</div>
              <h3>Embed &amp; Read</h3>
              <p>A 512-dim identity embedding is extracted; a multi-scale detector + EasyOCR reads the plate.</p>
              <div className="tags">
                <span className="chip">TransReID</span>
                <span className="chip">EasyOCR</span>
              </div>
            </div>
            <div className="step reveal">
              <div className="num">STAGE 04</div>
              <h3>Match &amp; Map</h3>
              <p>Plate hard-match (visual fallback) links vehicles; OSRM draws the real road route between cameras.</p>
              <div className="tags">
                <span className="chip">OSRM</span>
                <span className="chip">PostgreSQL</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* METHOD */}
      <section id="method">
        <div className="wrap">
          <div className="sec-head reveal">
            <span className="eyebrow">Methodology</span>
            <h2>The FusionReID model</h2>
            <p>A hybrid backbone with plate-aware fusion, trained with a multi-task objective on standard benchmarks and real footage.</p>
          </div>
          <div className="method-grid">
            <div className="mcard reveal">
              <div className="k">Backbone</div>
              <h3>ResNet50-IBN + TransReID</h3>
              <p>A CNN backbone with instance-batch normalization feeds a transformer re-identification head, producing a consistent 512-dimensional embedding per vehicle crop.</p>
              <div className="spec">
                Embedding &nbsp;→ <span>512-dim</span>
                <br />
                Losses &nbsp;→ <span>classification + metric/triplet + attribute</span>
                <br />
                Optimization &nbsp;→ <span>multi-task learning</span>
              </div>
            </div>
            <div className="mcard reveal">
              <div className="k">Plate Stream</div>
              <h3>Multi-scale plate + OCR</h3>
              <p>A fine-tuned YOLOv8 plate detector runs at three scales (640 / 1280 / 1920 px) to catch small plates in 4K footage; EasyOCR returns text with a confidence score.</p>
              <div className="spec">
                Scales &nbsp;→ <span>640 · 1280 · 1920 px</span>
                <br />
                Example &nbsp;→ <span>CHB33661 @ 0.73</span>
                <br />
                Fusion &nbsp;→ <span>plate hard-match, visual fallback</span>
              </div>
            </div>
            <div className="mcard reveal">
              <div className="k">Training Compute</div>
              <h3>4× NVIDIA RTX 4090</h3>
              <p>
                Model training and VeRi-776 benchmark evaluation were run on a dedicated GPU server,
                with local pipeline testing on a MacBook.
              </p>
              <div className="spec">
                GPUs &nbsp;→ <span>4× RTX 4090</span>
                <br />
                Lab &nbsp;→ <span>CONTI Lab, Chung-Ang University, South Korea</span>
                <br />
                Dataset &nbsp;→ <span>VeRi-776 · 37,746 train images</span>
              </div>
            </div>
            <div className="mcard reveal">
              <div className="k">Trajectory</div>
              <h3>OSRM road-path routing</h3>
              <p>When a plate matches across two GPS-pinned cameras, OSRM + OpenStreetMap generate the actual drivable route — with distance and travel time — instead of a straight line.</p>
              <div className="spec">
                Routing &nbsp;→ <span>OSRM + OpenStreetMap</span>
                <br />
                Output &nbsp;→ <span>road path · distance · ETA</span>
                <br />
                Storage &nbsp;→ <span>PostgreSQL / JSONB</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* RESULTS TABLE */}
      <section>
        <div className="wrap">
          <div className="sec-head reveal">
            <span className="eyebrow">Evaluation</span>
            <h2>FusionReID vs. TransReID baseline</h2>
            <p>Consistent gains across every rank level and mAP, with no added gallery-side computation at inference time.</p>
          </div>
          <div className="tbl-wrap reveal">
            <table>
              <thead>
                <tr>
                  <th>Metric</th>
                  <th>TransReID baseline</th>
                  <th>FusionReID (ours)</th>
                  <th>Improvement</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Rank-1 Accuracy</td>
                  <td>89.39%</td>
                  <td className="win">91.36%</td>
                  <td className="delta">+1.97</td>
                </tr>
                <tr>
                  <td>Rank-5 Accuracy</td>
                  <td>94.70%</td>
                  <td className="win">96.13%</td>
                  <td className="delta">+1.43</td>
                </tr>
                <tr>
                  <td>Rank-10 Accuracy</td>
                  <td>96.36%</td>
                  <td className="win">97.38%</td>
                  <td className="delta">+1.02</td>
                </tr>
                <tr>
                  <td>mean Average Precision</td>
                  <td>64.24%</td>
                  <td className="win">65.77%</td>
                  <td className="delta">+1.53</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="tbl-note">Dataset: VeRi-776 — 776 identities · 20 cameras · 1,678 query · 11,579 gallery images.</p>
        </div>
      </section>

      {/* GALLERY */}
      <section>
        <div className="wrap">
          <div className="sec-head reveal">
            <span className="eyebrow">The application</span>
            <h2>Built for operators, not just researchers</h2>
            <p>A FastAPI + Next.js web app with a live pipeline view.</p>
          </div>
          <div className="gallery">
            <div className="shot frame reveal">
              <Corners />
              <span className="detect-tag">01 · Home</span>
              <img src={homePageImg} alt="Homepage — upload and pipeline overview" />
            </div>
            <div className="shot frame reveal">
              <Corners />
              <span className="detect-tag">02 · History</span>
              <img src={historyPageImg} alt="History page" />
            </div>
            <div className="shot frame reveal">
              <Corners />
              <span className="detect-tag">03 · History</span>
              <img src={historyPage2Img} alt="History page detail view" />
            </div>
            <div className="shot frame reveal">
              <Corners />
              <span className="detect-tag">04 · Trajectory</span>
              <video src={trajectoryVideo} controls preload="metadata" playsInline />
            </div>
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section id="team">
        <div className="wrap">
          <div className="sec-head reveal">
            <span className="eyebrow">People</span>
            <h2>Team &amp; acknowledgements</h2>
          </div>
          <div className="team-grid">
            <div className="person reveal">
              <div className="role">Author</div>
              <div className="pname">Muhammad Ahsan Tayyab</div>
              <div className="pmeta">22-ARID-816 · BSCS</div>
            </div>
            
            <div className="person reveal">
              <div className="role">Supervisor</div>
              <div className="pname">Dr. Noureen Zafar</div>
              <div className="pmeta">UIIT · PMAS-Arid Agriculture University</div>
            </div>
          </div>
          <div className="ack reveal">
            <div className="k">Compute &amp; training support</div>
            <p>
              Model training and benchmark evaluation on 4× NVIDIA RTX 4090 were made possible with
              the support of <b>Muhammad Sibtain Abbas</b> (PhD Candidate) at the{' '}
              <b>CONTI Lab, Chung-Ang University, South Korea</b>. Sincere thanks to the faculty of
              UIIT and to our families for their support throughout this project.
            </p>
          </div>
        </div>
      </section>

      {/* FUTURE WORK */}
      <section>
        <div className="wrap">
          <div className="sec-head reveal">
            <span className="eyebrow">Roadmap</span>
            <h2>Future work</h2>
          </div>
          <div className="fut-grid reveal">
            <div className="fut">
              <span className="i">→</span>
              <span className="t">
                <b>Live RTSP streams</b> for real-time tracking and instant alerts, beyond batch upload.
              </span>
            </div>
            <div className="fut">
              <span className="i">→</span>
              <span className="t">
                <b>Multi-script OCR</b> for Urdu / mixed plates via custom-trained models.
              </span>
            </div>
            <div className="fut">
              <span className="i">→</span>
              <span className="t">
                <b>Object tracking</b> (DeepSORT / ByteTrack) for temporal consistency per video.
              </span>
            </div>
            <div className="fut">
              <span className="i">→</span>
              <span className="t">
                <b>Attribute search</b> exposing color, type and model for richer filtering.
              </span>
            </div>
            <div className="fut">
              <span className="i">→</span>
              <span className="t">
                <b>GPU acceleration</b> with quantization and pruning for near real-time inference.
              </span>
            </div>
            <div className="fut">
              <span className="i">→</span>
              <span className="t">
                <b>Privacy &amp; security</b> — role-based access, audit logs, on-device inference.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* REFERENCES */}
      <section>
        <div className="wrap">
          <div className="sec-head reveal">
            <span className="eyebrow">Selected references</span>
            <h2>Built on prior work</h2>
          </div>
          <div className="refs reveal">
            <div className="r"><span className="n">[1]</span> Liu et al. A deep learning-based approach to progressive vehicle re-identification for urban surveillance. ECCV, 2016.</div>
            <div className="r"><span className="n">[2]</span> Hermans, Beyer, Leibe. In defense of the triplet loss for person re-identification. arXiv:1703.07737, 2017.</div>
            <div className="r"><span className="n">[3]</span> Liu et al. Large-scale vehicle re-identification in urban surveillance videos. ICME, 2016.</div>
            <div className="r"><span className="n">[4]</span> Wang et al. Vehicle re-identification with quadruple directional deep learning features. IEEE T-ITS, 2017.</div>
            <div className="r"><span className="n">[5]</span> Hu, Shen, Sun. Squeeze-and-excitation networks. CVPR, 2018.</div>
            <div className="r"><span className="n">[6]</span> He et al. TransReID: Transformer-based object re-identification. ICCV, 2021.</div>
            <div className="r"><span className="n">[7]</span> Dosovitskiy et al. An image is worth 16×16 words: Transformers for image recognition at scale. ICLR, 2021.</div>
            <div className="r"><span className="n">[8]</span> Li, Wang, Shen. Towards end-to-end car license plate detection and recognition with deep neural networks. IEEE T-ITS, 2019.</div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <div className="wrap f-in">
          <div>
            <div className="ftitle">Deep Learning Based Vehicle Re-Identification</div>
            <div className="fmeta" style={{ marginTop: '6px' }}>
              UIIT · PMAS-Arid Agriculture University Rawalpindi · 2025 - 2026
            </div>
          </div>
          <div className="fmeta">Ahsan Tayyab &nbsp;|&nbsp; Supervisor: Dr. Noureen Zafar</div>
        </div>
      </footer>

      {demoOpen && <VideoModal src={demoVideo} onClose={() => setDemoOpen(false)} />}
    </>
  )
}
