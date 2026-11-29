/* ==========================================================================
   1. VARIABLES & BASE RESET
   ========================================================================== */
:root {
  --bg: #fafafa;
  --ink: #141414;
  --mut: #7a7a7a;
  --soft: #f2f2f2;
  --line: #ececec;
  --acc: #ff5a2b;
  --cream: #f6efe6;
  --blush: #f9e6ea;
  --sage: #eaf2ec;
  --r: 22px;
  color-scheme: light;
  box-sizing: border-box;
}

* {
  box-sizing: border-box;
  -webkit-tap-highlight-color: transparent;
}

[hidden] {
  display: none !important;
}

body {
  margin: 0;
  background: linear-gradient(180deg, #fce8d5 0, #fafafa 380px) no-repeat #fafafa;
  color: var(--ink);
  font: 13.5px/1.45 'Plus Jakarta Sans', system-ui, sans-serif;
  padding-bottom: 60px;
}

button {
  font: inherit;
  color: inherit;
  cursor: pointer;
  border: 0;
  background: none;
}

select,
input,
textarea {
  color: var(--ink);
  font-family: inherit;
}

h1, h2, h3,
.logo b,
.code,
.stats b,
.pr2 {
  font-family: 'Poppins', 'Plus Jakarta Sans', system-ui, sans-serif;
}

/* ==========================================================================
   2. HEADER & NAVIGATION BAR
   ========================================================================== */
.wrap {
  max-width: 720px;
  margin: 0 auto;
  padding: 0 18px;
}

.top {
  padding: 4px 0 8px;
}

#owner .top {
  padding-top: calc(14px + env(safe-area-inset-top, 0px));
}

.hd {
  position: sticky;
  top: 0;
  z-index: 15;
  padding: calc(12px + env(safe-area-inset-top, 0px)) 0 10px;
  transition: background 0.25s, box-shadow 0.25s;
}

.hd.sc {
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  box-shadow: 0 1px 0 var(--line);
}

.bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.logo {
  font-weight: 800;
  font-size: 15.5px;
  letter-spacing: -0.02em;
  user-select: none;
  display: flex;
  align-items: center;
  gap: 8px;
}

.logo b {
  font-weight: 600;
}

.logo span {
  display: block;
  line-height: 1.15;
}

.logo small {
  display: inline-block;
  background: #fff;
  border-radius: 99px;
  padding: 2px 9px;
  margin-top: 3px;
  font-size: 11px;
  font-weight: 700;
  color: var(--mut);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.logo i {
  width: 30px;
  height: 30px;
  border-radius: 10px;
  background: var(--ink);
  display: grid;
  place-items: center;
  color: #fff;
  font-style: normal;
  font-size: 15px;
  transition: transform 0.2s;
}

.logo i.img {
  background: #fff;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  overflow: hidden;
}

.logo i img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.logo:active i {
  transform: scale(0.9) rotate(-8deg);
}

.rt {
  display: flex;
  gap: 8px;
  align-items: center;
}

.tb {
  background: #fff;
  border-radius: 99px;
  padding: 7px 12px;
  font-weight: 700;
  font-size: 12px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
}

.ib {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: #fff;
  display: grid;
  place-items: center;
  position: relative;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
}

.ib svg,
.nv svg {
  width: 19px;
  height: 19px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.ib .cnt {
  position: absolute;
  top: -3px;
  right: -3px;
  min-width: 18px;
  height: 18px;
  border-radius: 99px;
  background: var(--acc);
  color: #fff;
  font-size: 10.5px;
  font-weight: 800;
  font-style: normal;
  display: grid;
  place-items: center;
  padding: 0 4px;
}

.ib.on {
  background: var(--ink);
  color: #fff;
}

.ib.bump {
  animation: pop 0.4s;
}

.dot {
  position: absolute;
  top: 8px;
  right: 9px;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--acc);
  border: 2px solid #fff;
}

/* ==========================================================================
   3. HERO, SEARCH & CATEGORY PILLS
   ========================================================================== */
h1 {
  font-size: 24px;
  line-height: 1.12;
  margin: 12px 0 14px;
  font-weight: 400;
  letter-spacing: -0.03em;
  color: #555;
}

h1 b {
  color: var(--ink);
  font-weight: 700;
  display: block;
}

.sr {
  display: flex;
  gap: 10px;
}

.sr label {
  flex: 1;
  background: #fff;
  border-radius: 99px;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 0 16px;
  box-shadow: 0 2px 14px rgba(0, 0, 0, 0.05);
}

.sr input {
  flex: 1;
  border: 0;
  outline: 0;
  background: none;
  font: inherit;
  font-size: 13.5px;
  padding: 11px 0;
  min-width: 0;
}

.sr svg {
  width: 18px;
  height: 18px;
  fill: none;
  stroke: var(--mut);
  stroke-width: 2;
}

.fb {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: var(--ink);
  display: grid;
  place-items: center;
  color: #fff;
  flex: none;
}

.fb svg {
  width: 20px;
  height: 20px;
  fill: none;
  stroke: #fff;
  stroke-width: 2;
  stroke-linecap: round;
}

.pills {
  display: flex;
  gap: 8px;
  overflow-x: auto;
  scrollbar-width: none;
  padding: 14px 18px 6px;
  margin: 0 -18px;
}

.pills::-webkit-scrollbar {
  display: none;
}

.pill {
  flex: none;
  background: var(--soft);
  padding: 8px 14px;
  border-radius: 99px;
  font-weight: 600;
  font-size: 12.5px;
  transition: 0.25s;
}

.pill.on {
  background: var(--ink);
  color: #fff;
}

select.pill {
  border: 0;
  font-family: inherit;
  color: var(--ink);
  appearance: auto;
}

.promo {
  margin-top: 12px;
  border-radius: var(--r);
  background: var(--ink);
  color: #fff;
  padding: 12px 14px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
}

.promo b {
  display: block;
  font-size: 14px;
}

.promo span {
  color: #bbb;
  font-size: 12.5px;
}

.promo button {
  background: #fff;
  color: var(--ink);
  border-radius: 99px;
  padding: 9px 16px;
  font-weight: 700;
  flex: none;
}

/* ==========================================================================
   4. MENU SECTIONS & CARDS
   ========================================================================== */
.sec {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin: 14px 0 4px;
  font-weight: 800;
  font-size: 15px;
}

.sec small {
  font-weight: 500;
  color: var(--mut);
}

.sub {
  font-weight: 700;
  font-size: 12.5px;
  color: var(--mut);
  margin: 14px 0 0;
}

.grid {
  display: grid;
  gap: 12px;
  margin-top: 8px;
}

.lgg {
  grid-template-columns: 1fr;
}

.ptg {
  grid-template-columns: 1fr 1fr;
}

@media (min-width: 700px) {
  .lgg {
    grid-template-columns: 1fr 1fr;
  }
  .ptg {
    grid-template-columns: repeat(3, 1fr);
  }
}

/* Long Card (Featured / Best Seller / Promo) */
.card {
  border-radius: var(--r);
  padding: 16px 8px 14px 16px;
  display: flex;
  align-items: center;
  gap: 6px;
  min-height: 136px;
  cursor: pointer;
  position: relative;
  animation: rise 0.55s cubic-bezier(0.2, 0.8, 0.2, 1) both;
  animation-delay: calc(var(--i) * 45ms);
  transition: transform 0.2s;
}

.card:active {
  transform: scale(0.985);
}

@keyframes rise {
  from {
    opacity: 0;
    transform: translateY(16px);
  }
}

.card.sold {
  opacity: 0.6;
}

.tx {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 3px;
  align-self: stretch;
  justify-content: center;
}

.tx .sb {
  font-size: 11.5px;
  color: #6b6258;
}

.tx h3 {
  margin: 0;
  font-size: 15px;
  line-height: 1.2;
  font-weight: 600;
  letter-spacing: -0.01em;
}

.tx .pr {
  font-weight: 700;
  margin: 6px 0 8px;
}

.tx .pr s {
  color: #9a9086;
  font-weight: 500;
  margin-right: 6px;
  font-size: 12px;
}

.bd {
  display: flex;
  gap: 5px;
  flex-wrap: wrap;
  margin-bottom: 6px;
}

.tg {
  font-size: 10.5px;
  font-weight: 800;
  padding: 3px 8px;
  border-radius: 7px;
  line-height: 1.3;
  letter-spacing: 0.01em;
}

.tg.d {
  background: #1fa463;
  color: #fff;
}

.tg.b {
  background: #ffd34d;
  color: #4a3300;
}

.go {
  align-self: flex-start;
  background: var(--ink);
  color: #fff;
  border-radius: 99px;
  padding: 8px 18px;
  font-weight: 700;
  font-size: 12.5px;
}

.go:disabled {
  background: #bbb;
}

/* Quantity Stepper */
.q {
  align-self: flex-start;
  display: flex;
  align-items: center;
  background: #fff;
  border-radius: 99px;
  padding: 3px;
}

.q button {
  width: 32px;
  height: 32px;
  font-size: 18px;
  font-weight: 700;
}

.q span {
  min-width: 24px;
  height: 24px;
  border-radius: 50%;
  background: var(--ink);
  color: #fff;
  display: grid;
  place-items: center;
  font-weight: 700;
  font-size: 12px;
}

.q.mini button {
  width: 24px;
  height: 24px;
  font-size: 16px;
}

.q.mini span {
  min-width: 20px;
  height: 20px;
  font-size: 11px;
}

/* Plate & Dish Visuals */
.vis {
  position: relative;
  margin-top: 14px;
  width: 112px;
  flex: none;
  display: grid;
  place-items: center;
}

.plate {
  width: 100px;
  height: 100px;
  border-radius: 50%;
  background: radial-gradient(circle at 35% 30%, #fff 0 55%, #f1ece4 100%);
  box-shadow: 0 18px 26px -8px rgba(60, 40, 20, 0.28),
              inset 0 0 0 7px #fff,
              inset 0 0 0 8px #eee6da;
  display: grid;
  place-items: center;
  transform: rotate(-8deg);
  animation: float 5s ease-in-out infinite;
  animation-delay: calc(var(--i) * -0.7s);
}

@keyframes float {
  50% {
    transform: rotate(-3deg) translateY(-6px);
  }
}

.plate svg {
  width: 58%;
  color: #3a2a1a;
  opacity: 0.82;
}

.plate.ph {
  padding: 9px;
}

.plate.ph img {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  object-fit: cover;
}

/* Portrait Card (Regular Grid) */
.card.pt {
  flex-direction: column;
  align-items: stretch;
  gap: 0;
  padding: 12px 10px 10px;
  min-height: 0;
  text-align: center;
  border-radius: 20px;
}

.pt h3 {
  margin: 0;
  font-size: 12.5px;
  font-weight: 600;
  line-height: 1.25;
  letter-spacing: 0;
  min-height: 30px;
  padding: 0 18px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.pt .fv {
  top: 8px;
  right: 8px;
  width: 26px;
  height: 26px;
}

.pt .fv svg {
  width: 14px;
  height: 14px;
}

.pvis {
  position: relative;
  display: grid;
  place-items: center;
  margin: 8px 0 6px;
}

.pt .plate {
  width: 92px;
  height: 92px;
}

.soldtag {
  position: absolute;
  background: var(--ink);
  color: #fff;
  font-size: 11px;
  font-weight: 700;
  padding: 3px 10px;
  border-radius: 99px;
}

.pf {
  display: flex;
  justify-content: space-between;
  align-items: center;
  text-align: left;
}

.pp2 {
  font-weight: 700;
  font-size: 13px;
}

.pl {
  width: 30px;
  height: 30px;
  border-radius: 10px;
  background: var(--ink);
  color: #fff;
  font-size: 19px;
  line-height: 1;
  font-weight: 600;
  display: grid;
  place-items: center;
  transition: transform 0.15s;
}

.pl:active {
  transform: scale(0.9);
}

/* Favorite Heart Button */
.fv {
  position: absolute;
  right: 10px;
  top: 10px;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.9);
  display: grid;
  place-items: center;
  z-index: 2;
}

.fv svg,
.hrt svg {
  width: 17px;
  height: 17px;
  fill: none;
  stroke: var(--ink);
  stroke-width: 2;
}

.fv.on svg,
.hrt.on svg {
  fill: var(--acc);
  stroke: var(--acc);
}

.on.pop svg {
  animation: pop 0.45s;
}

@keyframes pop {
  40% { transform: scale(1.5); }
  70% { transform: scale(0.9); }
}

.empty {
  text-align: center;
  color: var(--mut);
  padding: 50px 0;
  grid-column: 1 / -1;
}

/* ==========================================================================
   5. BOTTOM SHEET & MODALS
   ========================================================================== */
#scrim {
  position: fixed;
  inset: 0;
  background: rgba(20, 14, 8, 0.45);
  opacity: 0;
  pointer-events: none;
  transition: 0.3s;
  z-index: 20;
}

#scrim.on {
  opacity: 1;
  pointer-events: auto;
}

#sheet {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  max-width: 720px;
  margin: 0 auto;
  background: #fff;
  border-radius: 30px 30px 0 0;
  z-index: 21;
  transform: translateY(105%);
  transition: transform 0.45s cubic-bezier(0.2, 0.9, 0.2, 1);
  max-height: 92%;
  overflow: auto;
  padding: 18px 20px calc(22px + env(safe-area-inset-bottom, 0px));
}

#sheet.on {
  transform: none;
}

.grab {
  width: 42px;
  height: 4px;
  border-radius: 9px;
  background: var(--line);
  margin: -6px auto 14px;
}

#sheet h2 {
  margin: 0 0 6px;
  font-size: 18px;
  font-weight: 800;
  letter-spacing: -0.02em;
}

/* Product Detail View inside Sheet */
.det {
  margin: -18px -20px 0;
  padding: 18px 20px 70px;
  background: linear-gradient(180deg, #fce8d5, #fff);
  text-align: center;
  position: relative;
}

.det .plate {
  width: 150px;
  height: 150px;
  margin: 6px auto 0;
}

.back {
  position: absolute;
  left: 18px;
  top: 18px;
}

.dbody {
  background: #fff;
  margin: -48px -20px 0;
  border-radius: 30px 30px 0 0;
  padding: 22px 20px 0;
  position: relative;
}

.dh {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
}

.dh h2 {
  font-size: 19px;
  margin: 0;
}

.stars {
  color: #f5a623;
  letter-spacing: 1px;
}

.pr2 {
  font-size: 22px;
  font-weight: 800;
}

.pr2 s {
  color: #b0b0b0;
  font-weight: 500;
  font-size: 15px;
  margin-left: 6px;
}

.hrt {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background: var(--soft);
  display: grid;
  place-items: center;
}

.opt {
  margin: 14px 0 0;
}

.opt b {
  display: block;
  margin-bottom: 7px;
  font-size: 13px;
}

.opt div {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

/* Primary & Secondary CTAs */
.cta {
  width: 100%;
  background: var(--ink);
  color: #fff;
  border-radius: 99px;
  padding: 14px;
  font-weight: 700;
  font-size: 14.5px;
  margin-top: 16px;
  transition: transform 0.15s;
}

.cta:active {
  transform: scale(0.98);
}

.cta.alt {
  background: var(--soft);
  color: var(--ink);
  margin-top: 8px;
}

.cta.s {
  padding: 10px;
  font-size: 12.5px;
  margin: 0 0 6px;
}

/* Cart, Checkout, QRIS & Order Tracking */
.line {
  display: flex;
  justify-content: space-between;
  gap: 10px;
  padding: 12px 0;
  border-bottom: 1px dashed var(--line);
  align-items: center;
}

.line .n {
  flex: 1;
  font-weight: 600;
}

.line small {
  color: var(--mut);
  display: block;
  font-weight: 400;
}

.line .q {
  background: var(--soft);
}

.sum {
  display: flex;
  justify-content: space-between;
  padding: 3px 0;
  color: var(--mut);
}

.sum.t {
  color: var(--ink);
  font-weight: 800;
  font-size: 18px;
  padding-top: 10px;
}

textarea,
.in {
  width: 100%;
  border: 1px solid var(--line);
  background: var(--bg);
  border-radius: 16px;
  padding: 12px 14px;
  font: inherit;
  margin-top: 12px;
  color: var(--ink);
}

.pm {
  display: grid;
  gap: 8px;
  margin: 12px 0;
}

.pm button {
  text-align: left;
  border: 1.5px solid var(--line);
  border-radius: 18px;
  padding: 14px 16px;
  background: #fff;
}

.pm button.on {
  border-color: var(--ink);
  background: var(--cream);
}

.pm i {
  display: block;
  font-style: normal;
  font-size: 12px;
  color: var(--mut);
}

.qr {
  background: #fff;
  border: 1px solid var(--line);
  border-radius: 20px;
  padding: 14px;
  margin: 10px auto;
  width: min(230px, 100%);
  position: relative;
  overflow: hidden;
}

.qr::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  height: 3px;
  background: var(--acc);
  box-shadow: 0 0 12px var(--acc);
  animation: scan 2.2s ease-in-out infinite;
}

@keyframes scan {
  0%, 100% { top: 8%; }
  50% { top: 90%; }
}

.center {
  text-align: center;
}

.mut {
  color: var(--mut);
}

.demo {
  font-size: 12px;
  color: var(--mut);
}

svg.ck {
  width: 96px;
  height: 96px;
  display: block;
  margin: 6px auto;
}

.ck circle {
  fill: none;
  stroke: #2f9e6a;
  stroke-width: 4;
  stroke-dasharray: 252;
  stroke-dashoffset: 252;
  animation: dr 0.7s 0.1s forwards;
}

.ck path {
  fill: none;
  stroke: #2f9e6a;
  stroke-width: 5;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-dasharray: 60;
  stroke-dashoffset: 60;
  animation: dr 0.4s 0.7s forwards;
}

@keyframes dr {
  to { stroke-dashoffset: 0; }
}

.code {
  font-size: 42px;
  font-weight: 800;
  letter-spacing: -0.03em;
  animation: rise 0.6s 0.9s both;
}

.conf {
  position: fixed;
  left: 50%;
  top: 32%;
  width: 9px;
  height: 9px;
  border-radius: 2px;
  pointer-events: none;
  z-index: 30;
  animation: fly 1.3s cubic-bezier(0.1, 0.7, 0.3, 1) forwards;
}

@keyframes fly {
  to {
    transform: translate(var(--x), var(--y)) rotate(var(--r));
    opacity: 0;
  }
}

.track {
  display: flex;
  margin: 18px 0 6px;
}

.st {
  flex: 1;
  text-align: center;
  font-size: 12px;
  color: var(--mut);
  position: relative;
}

.st::before {
  content: "";
  display: block;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  border: 2px solid var(--line);
  background: #fff;
  margin: 0 auto 6px;
  position: relative;
  z-index: 1;
  transition: 0.4s;
}

.st::after {
  content: "";
  position: absolute;
  top: 9px;
  left: -50%;
  width: 100%;
  height: 2px;
  background: var(--line);
}

.st:first-child::after {
  display: none;
}

.st.on {
  color: var(--ink);
  font-weight: 700;
}

.st.on::before {
  background: var(--ink);
  border-color: var(--ink);
  animation: pop 0.5s;
}

.st.on::after {
  background: var(--ink);
}

.oc {
  background: var(--cream);
  border-radius: 22px;
  padding: 16px;
  margin-top: 12px;
}

.oc .h {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.badge {
  font-size: 10.5px;
  font-weight: 700;
  padding: 3px 9px;
  border-radius: 99px;
  background: #fff;
}

.badge.menunggu {
  background: var(--acc);
  color: #fff;
}

.badge.diproses {
  background: #f5c04a;
}

.badge.selesai {
  background: #2f9e6a;
  color: #fff;
}

/* ==========================================================================
   6. OWNER / CASHIER DASHBOARD & PIN MODAL
   ========================================================================== */
.ownbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
  margin-top: 14px;
}

.stats div {
  background: var(--cream);
  border-radius: 16px;
  padding: 10px 12px;
}

.stats b {
  font-size: 15px;
  display: block;
  font-weight: 600;
}

.stats small {
  color: var(--mut);
  font-size: 11px;
}

.ord {
  background: #fff;
  border: 1px solid var(--line);
  border-left: 4px solid var(--c, #ccc);
  border-radius: 14px;
  padding: 11px 12px;
  margin-top: 8px;
}

.ord .h {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.ord .h b {
  font-size: 13px;
  font-family: 'Poppins', sans-serif;
  font-weight: 600;
}

.st-menunggu { --c: #ff5a2b; }
.st-diproses { --c: #f5b932; }
.st-selesai { --c: #2f9e6a; }

.oi {
  font-size: 12.5px;
  margin: 5px 0;
  line-height: 1.4;
}

.om {
  display: flex;
  gap: 8px;
  align-items: center;
  font-size: 12px;
  color: var(--mut);
}

.om b {
  color: var(--ink);
  font-size: 13px;
}

.pay {
  font-size: 10.5px;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: 99px;
}

.pay.ok {
  background: #dff3e8;
  color: #17794a;
}

.pay.no {
  background: #fde8e7;
  color: #c62828;
}

.ac {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 8px;
}

.sm {
  font-size: 11.5px;
  font-weight: 700;
  padding: 6px 12px;
  border-radius: 99px;
  background: var(--ink);
  color: #fff;
  margin: 6px 6px 0 0;
}

.ac .sm {
  margin: 0;
}

.sm.o {
  background: #fff;
  color: var(--ink);
  border: 1px solid var(--line);
}

.sm.am {
  background: #f5b932;
  color: #3d2c00;
}

.sm.gr {
  background: #1fa463;
  color: #fff;
}

.sm.og {
  background: #fff;
  color: #17794a;
  border: 1px solid #1fa463;
}

.sm.rd {
  background: #fde8e7;
  color: #c62828;
  margin-left: auto;
}

.mrow {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 6px 10px;
  padding: 14px 0;
  border-bottom: 1px dashed #ddd;
  align-items: center;
}

.mrow .ctl {
  grid-column: 1 / -1;
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  align-items: center;
}

.mrow label {
  font-size: 12px;
  display: flex;
  gap: 5px;
  align-items: center;
}

.mrow select,
.mrow input[type=number] {
  border: 1px solid var(--line);
  background: #fff;
  border-radius: 10px;
  padding: 4px 7px;
  font: inherit;
  font-size: 12px;
  width: auto;
}

.mrow input[type=number] {
  width: 84px;
}

.mr {
  display: flex;
  gap: 10px;
  align-items: center;
  min-width: 0;
}

.th {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  overflow: hidden;
  background: var(--cream);
  display: grid;
  place-items: center;
  flex: none;
  color: #3a2a1a;
}

.th img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.th svg {
  width: 56%;
}

.th.big {
  width: 120px;
  height: 120px;
  margin: 0 auto 10px;
  font-size: 44px;
}

.fl {
  display: block;
  font-size: 12px;
  font-weight: 700;
  margin-top: 10px;
  color: var(--mut);
}

.fl .in {
  margin-top: 4px;
  font-weight: 400;
  color: var(--ink);
}

.two {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}

.chk {
  display: flex;
  gap: 6px;
  align-items: center;
  font-weight: 600;
  margin-top: 12px;
}

/* PIN Modal */
#modal {
  position: fixed;
  inset: 0;
  display: none;
  place-items: center;
  z-index: 40;
  background: rgba(20, 14, 8, 0.5);
  padding: 20px;
}

#modal.on {
  display: grid;
}

.dlg {
  background: #fff;
  border-radius: 28px;
  padding: 24px;
  width: min(340px, 100%);
  text-align: center;
  animation: rise 0.35s both;
}

.dlg input {
  text-align: center;
  font-size: 26px;
  letter-spacing: 0.5em;
  font-weight: 700;
}

.dlg.err {
  animation: shake 0.35s;
}

@keyframes shake {
  25% { transform: translateX(-8px); }
  75% { transform: translateX(8px); }
}

@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-delay: 0s !important;
    transition-duration: 0.01ms !important;
  }
}


/* Toast notifikasi */
.toast{position:fixed;left:50%;bottom:calc(20px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);background:#141414;color:#fff;padding:10px 16px;border-radius:99px;font-size:12.5px;font-weight:600;z-index:60;max-width:90%;text-align:center;animation:tin .3s both}
@keyframes tin{from{opacity:0}}


/* ==========================================================================
   REVISI: tracker status, detail menu, dashboard, responsif
   ========================================================================== */

/* --- Tracker status pesanan (motion) --- */
.trk{position:relative;display:grid;grid-template-columns:repeat(3,1fr);margin:20px 0 8px}
.trk .rail{position:absolute;top:16px;left:16.66%;right:16.66%;height:4px;border-radius:9px;background:var(--line)}
.trk .fill{position:absolute;inset:0 auto 0 0;width:var(--w);border-radius:9px;background:linear-gradient(90deg,#1fa463,#4fd193);animation:grow 1s cubic-bezier(.3,.9,.3,1) both}
@keyframes grow{from{width:0}}
.tk{position:relative;z-index:1;text-align:center;font-size:12px;color:var(--mut);font-weight:500}
.tk .dot{position:relative;width:36px;height:36px;border-radius:50%;margin:0 auto 6px;display:grid;place-items:center;background:#fff;border:2px solid var(--line);transition:.4s}
.tk .dot svg{width:17px;height:17px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
.tk.done .dot{background:#1fa463;border-color:#1fa463;color:#fff;animation:pop .55s}
.tk.now .dot{background:var(--ink);border-color:var(--ink);color:#fff}
.tk.now .dot::after{content:"";position:absolute;inset:-2px;border-radius:50%;border:2px solid var(--ink);animation:ring 1.7s ease-out infinite}
.tk.now svg{animation:wig 1.7s ease-in-out infinite}
.tk.now,.tk.done{color:var(--ink);font-weight:700}
@keyframes ring{from{transform:scale(1);opacity:.55}to{transform:scale(1.7);opacity:0}}
@keyframes wig{50%{transform:rotate(-12deg) scale(1.1)}}

/* --- Detail menu: header peach menutup garis putih atas --- */
#sheet.flush{padding-top:0}
#sheet.flush .det{margin:0 -20px;padding:64px 20px 64px;border-radius:0}
.det .back{top:16px;left:16px}

/* --- Dashboard pemilik --- */
.ohero{margin-top:calc(14px + env(safe-area-inset-top,0px));border-radius:26px;padding:16px 18px 18px;color:#fff;position:relative;overflow:hidden;background:radial-gradient(120% 140% at 100% 0%,rgba(255,154,60,.35) 0,transparent 55%),linear-gradient(135deg,#141414,#2a1f17)}
.ohero::after{content:"";position:absolute;right:-34px;bottom:-40px;width:130px;height:130px;border-radius:50%;background:rgba(255,211,77,.1)}
.ohero-top,.ohero h1,.ohero-meta{position:relative;z-index:1}
.ohero-top{display:flex;align-items:center;justify-content:space-between;gap:10px}
.ohero .logo{color:#fff}.ohero .logo i{background:#fff;color:var(--ink)}
.ohero h1{color:#fff;font-size:22px;margin:16px 0 6px}.ohero h1 b{color:#ffd34d;display:inline;font-weight:700}
.ohero-meta{display:flex;gap:10px;align-items:center;flex-wrap:wrap;font-size:12px;color:#d9cbbd}
.live{display:inline-flex;align-items:center;gap:6px;background:rgba(255,255,255,.12);padding:3px 10px;border-radius:99px;font-weight:600;color:#fff}
.live::before{content:"";width:7px;height:7px;border-radius:50%;background:#46d28f;animation:blink 1.6s infinite}
.live.demo::before{background:#f5b932}
@keyframes blink{50%{opacity:.3;transform:scale(.7)}}
.swbtn{display:inline-flex;align-items:center;gap:7px;border-radius:99px;padding:8px 14px 8px 11px;font-weight:700;font-size:12px;color:#2b1d00;background:linear-gradient(135deg,#ffe08a,#ffb347);box-shadow:0 6px 16px rgba(255,170,60,.35);transition:transform .2s,box-shadow .2s}
.swbtn svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.swbtn:hover{transform:translateY(-1px);box-shadow:0 9px 20px rgba(255,170,60,.45)}
.swbtn:active{transform:scale(.96)}

.kpis{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:12px}
.kpi{display:flex;align-items:center;gap:10px;border-radius:18px;padding:12px;min-width:0;animation:rise .5s both}
.kpi:nth-child(1){background:#e6f4ec}.kpi:nth-child(2){background:#fdeedd;animation-delay:.06s}.kpi:nth-child(3){background:#fff3cf;animation-delay:.12s}
.kpi div{min-width:0}
.kpi .si{width:34px;height:34px;border-radius:12px;display:grid;place-items:center;background:#fff;flex:none}
.kpi .si svg{width:18px;height:18px;fill:none;stroke:var(--ink);stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.kpi b{display:block;font-family:'Poppins',sans-serif;font-size:15px;font-weight:600;line-height:1.25;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.kpi small{color:#6b6258;font-size:11px}
@media(max-width:480px){.kpis{grid-template-columns:1fr 1fr}.kpi:nth-child(3){grid-column:1/-1}}

.seg{display:flex;gap:4px;background:#fff;border:1px solid var(--line);border-radius:99px;padding:4px;margin:14px 0 4px;width:fit-content;max-width:100%;overflow-x:auto;scrollbar-width:none}
.seg button{border-radius:99px;padding:8px 16px;font-weight:600;font-size:12.5px;color:#6e6e6e;display:inline-flex;align-items:center;gap:6px;transition:.25s;white-space:nowrap}
.seg button.on{background:var(--ink);color:#fff}
.seg em{font-style:normal;font-size:10.5px;background:var(--acc);color:#fff;border-radius:99px;padding:1px 7px;font-weight:700}

.otool{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin:10px 0 2px}
.ofil{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;max-width:100%}
.fch{flex:none;display:inline-flex;gap:6px;align-items:center;background:#fff;border:1px solid var(--line);padding:6px 12px;border-radius:99px;font-size:12px;font-weight:600;transition:.2s}
.fch em{font-style:normal;background:var(--soft);border-radius:99px;padding:0 7px;font-size:11px}
.fch.on{background:var(--ink);color:#fff;border-color:var(--ink)}.fch.on em{background:rgba(255,255,255,.2)}
.newbtn{display:inline-flex;align-items:center;gap:6px;background:var(--ink);color:#fff;border-radius:99px;padding:8px 14px;font-size:12px;font-weight:700;transition:transform .15s}
.newbtn.wide{width:100%;justify-content:center;margin:10px 0 2px;padding:10px}
.newbtn:active{transform:scale(.97)}
.olist,.mlist{display:grid;gap:10px;margin-top:8px}
.olist .ord{margin-top:0;animation:rise .4s both;transition:transform .2s,box-shadow .2s}
.olist .ord:hover{transform:translateY(-2px);box-shadow:0 8px 20px rgba(0,0,0,.06)}
.mlist .mrow{background:#fff;border:1px solid var(--line);border-radius:16px;padding:12px 14px}
.badge.menunggu{animation:pulseb 1.8s ease-in-out infinite}
@keyframes pulseb{50%{box-shadow:0 0 0 5px rgba(255,90,43,.18)}}

/* --- Responsif: HP, tablet, laptop --- */
.wrap{max-width:1180px}
#sheet{max-height:92vh;max-height:92dvh}
@media(min-width:600px){
  .wrap{padding-left:24px;padding-right:24px}
  .lgg{grid-template-columns:1fr 1fr}
  .ptg{grid-template-columns:repeat(3,1fr)}
}
@media(min-width:768px){
  h1{font-size:30px}
  .sr{max-width:560px}
  .pills{flex-wrap:wrap;margin:0;padding:14px 0 6px}
  .plate{width:112px;height:112px}.vis{width:124px}
  .tx h3{font-size:16px}
  .pt .plate{width:108px;height:108px}.pt h3{font-size:14px;min-height:34px}
  .pl{width:34px;height:34px}
  .ohero{padding:20px 24px 22px}.ohero h1{font-size:26px}
  /* sheet jadi dialog di tengah layar */
  #sheet{left:50%;right:auto;bottom:auto;top:50%;width:min(540px,92vw);max-width:none;margin:0;border-radius:28px;opacity:0;pointer-events:none;padding-bottom:22px;transform:translate(-50%,-44%) scale(.96);transition:transform .4s cubic-bezier(.2,.9,.2,1),opacity .25s}
  #sheet.on{opacity:1;pointer-events:auto;transform:translate(-50%,-50%) scale(1)}
  .grab{display:none}
}
@media(min-width:900px){
  .ptg{grid-template-columns:repeat(4,1fr)}
  .olist,.mlist{grid-template-columns:1fr 1fr}
}
@media(min-width:1000px){
  .wrap{padding-left:32px;padding-right:32px}
  .lgg{grid-template-columns:repeat(3,1fr)}
}
@media(min-width:1200px){
  .ptg{grid-template-columns:repeat(5,1fr)}
  .olist{grid-template-columns:repeat(3,1fr)}
}
@media(max-width:360px){
  .wrap{padding-left:14px;padding-right:14px}
  h1{font-size:22px}
  .ptg{gap:8px}
}

/* Perapian header dashboard */
.swbtn{white-space:nowrap;flex:none}
.ohero .logo span,.ohero .logo b{white-space:nowrap}
@media(max-width:380px){.swbtn{padding:8px 11px}.swbtn svg{display:none}}
