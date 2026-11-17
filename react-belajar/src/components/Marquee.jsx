function Marquee() {
  return (
    <div className="marquee-container">
      <div className="marquee-content">
        {/* Kita ulang teksnya biar seamless (gak putus) */}
        <span>FRONTEND DEVELOPER ✦ REACT JS ✦ UI/UX ENTHUSIAST ✦ FUTURE PM ✦ </span>
        <span>FRONTEND DEVELOPER ✦ REACT JS ✦ UI/UX ENTHUSIAST ✦ FUTURE PM ✦ </span>
      </div>
    </div>
  );
}

export default Marquee;