function Marquee() {
  return (
    <div className="marquee-container" aria-hidden="true">
      <div className="marquee-content">
        {/* Kita ulang teksnya biar seamless (gak putus) */}
        <span>STUDENT DEVELOPER / REACT &amp; FRAMER MOTION / VANILLA CSS / BUILDING IN PUBLIC / </span>
        <span>STUDENT DEVELOPER / REACT &amp; FRAMER MOTION / VANILLA CSS / BUILDING IN PUBLIC / </span>
      </div>
    </div>
  );
}

export default Marquee;