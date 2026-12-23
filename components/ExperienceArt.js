// One drawing per job in Experience. Generated in Figma, then tidied and split into parts so
// Motion.js can move them on scroll. Each is complete as drawn, so it also works without motion.

function Grid({ id, size, color, opacity }) {
  return (
    <>
      <defs><pattern id={id} width={size} height={size} patternUnits="userSpaceOnUse"><path d={`M${size} 0H0v${size}`} stroke={color} strokeWidth="1" strokeOpacity={opacity} /></pattern></defs>
      <rect width="520" height="340" fill={`url(#${id})`} />
    </>
  );
}

// Loose shapes being fitted into an app window
function Blocks() {
  return (
    <>
      <Grid id="blocks-grid" size={26} color="#fff" opacity=".14" />
      <path d="M48 132h166M98 81v184M45 226h169M176 32v66M199 65h143v13" stroke="#c7d1ff" strokeOpacity=".7" strokeDasharray="5 6" />
      <path d="m204 127 5 5-5 5m0 84 5 5-5 5" stroke="#fff" />
      <g stroke="#fff">
        <rect x="66" y="100" width="64" height="64" fill="#c7d1ff" /><path d="m66 100 64 64" strokeOpacity=".65" />
        <path d="M62 226a36 36 0 0 1 72 0z" fill="#96a7ff" /><path d="M92 238h12m-6-6v12" />
        <circle cx="176" cy="65" r="23" fill="#fff" /><path d="M170 65h12m-6-6v12" stroke="#263acb" />
        <path d="M56 110V90h20m44 84h20v-20M216 88V66h22m212 0h22v22m0 170v22h-22m-212 0h-22v-22" />
        <rect x="228" y="78" width="232" height="190" fill="#263acb" /><path d="M228 110h232" />
      </g>
      <g fill="#fff"><circle cx="244" cy="94" r="3" /><circle cx="256" cy="94" r="3" fill="#c7d1ff" /><circle cx="268" cy="94" r="3" fill="#96a7ff" /></g>
      <path d="M427 94h17" stroke="#c7d1ff" />
      <path d="M246 128h72v72h-72zM334 200v-72a72 72 0 0 1 72 72zM246 250a36 36 0 0 1 72 0z" stroke="#c7d1ff" strokeOpacity=".7" strokeDasharray="4 4" />
      <g stroke="#fff">
        <rect className="block" data-from="-180 -28" x="246" y="128" width="72" height="72" fill="#c7d1ff" />
        <path className="block" data-from="-184 -24" d="M246 250a36 36 0 0 1 72 0z" fill="#96a7ff" />
        <circle className="block" data-from="-246 -79" cx="422" cy="144" r="16" fill="#fff" />
        <path className="block" data-from="0 -40" d="M334 200v-72a72 72 0 0 1 72 72z" fill="#96a7ff" />
        <rect className="block" data-from="0 40" x="334" y="216" width="104" height="34" fill="#96a7ff" />
      </g>
      <path d="M228 298h232m-232-6v12m232-12v12" stroke="#c7d1ff" />
      <circle cx="344" cy="298" r="4" fill="#263acb" stroke="#c7d1ff" />
    </>
  );
}

// A radar over a map of servers and sites, with one weak spot found
function Radar() {
  const pale = '#bdc8ff', ink = '#171821';
  return (
    <>
      <Grid id="radar-grid" size={40} color={pale} opacity=".1" />
      <path d="M18 32V18h14m456 0h14v14M18 308v14h14m456 0h14v-14" stroke="#faf9f5" strokeOpacity=".6" />
      <path d="M256 116h29V83h36M256 226h29v40h41m23-160v66m0-32h91v25m-67 101h67v-53M349 60V47h102v20m0 36v37M349 210v32" stroke={pale} strokeOpacity=".32" />
      <g fill={ink} stroke="#777d9e"><circle cx="285" cy="116" r="4" /><circle cx="349" cy="140" r="4" /><circle cx="440" cy="266" r="4" /></g>
      <circle cx="158" cy="172" r="109" fill={ink} stroke="#faf9f5" />
      <path d="M49 172h218M158 63v218" stroke={pale} strokeOpacity=".25" />
      <g stroke={pale} strokeOpacity=".4"><circle cx="158" cy="172" r="81" /><circle cx="158" cy="172" r="54" /><circle cx="158" cy="172" r="27" /></g>
      <path d="M158 55v9m0 216v9M41 172h9m216 0h9" stroke="#faf9f5" />
      <g className="radar-sweep">
        <path d="M158 172 244.6 105.8A109 109 0 0 1 267 172z" fill={pale} fillOpacity=".16" /><path d="M158 172 244.6 105.8" stroke={pale} />
      </g>
      <g fill={ink} stroke={pale}><circle cx="113" cy="129" r="4" /><circle cx="126" cy="225" r="4" /><circle cx="219" cy="210" r="4" /><circle cx="205" cy="143" r="4" fill={pale} /></g>
      <circle cx="158" cy="172" r="4" fill="#faf9f5" />
      <g fill={ink} stroke="#8c94bb">
        <rect x="321" y="60" width="56" height="46" rx="3" /><path d="M321 75h56m-56 15h56M329 68h4m10 0h24M329 83h4m10 0h24M329 98h4m10 0h24" />
        <rect x="426" y="67" width="50" height="36" rx="3" /><path d="M426 78h50M433 73h3m4 0h3M434 87h17m-17 7h31" />
        <rect x="328" y="172" width="42" height="38" rx="3" /><path d="M328 185h42m-42 13h42M334 179h4m6 0h18M334 192h4m6 0h18M334 204h4m6 0h18" />
        <rect x="326" y="242" width="56" height="44" rx="3" /><path d="M326 254h56M333 248h3m4 0h3M336 263h15m-15 7h36m-36 7h27" />
      </g>
      <g stroke="#ff8a66">
        <rect x="410" y="165" width="60" height="48" rx="3" fill="#33252a" /><path d="M410 178h60M417 172h3m5 0h3" />
        <circle cx="440" cy="195" r="8" /><circle cx="440" cy="195" r="2" fill="#ff8a66" stroke="none" />
        <path className="radar-lock" d="M400 175v-20h20m40 0h20v20m-80 28v20h20m40 0h20v-20" />
      </g>
    </>
  );
}

const CABLES = 'M228 89v19h-82v37M292 89v19h82v37M116 185v31H80v30M176 185v43h16v18M344 185v43h-16v18M404 185v31h36v30';

// A router feeding two switches and four computers, with data moving down the cables
function Topology() {
  const green = 'var(--net)', paper = 'var(--net-fill)';
  return (
    <>
      <Grid id="topology-grid" size={20} color={green} opacity=".1" />
      <path d="M16 26V16h10m468 0h10v10M16 314v10h10m468 0h10v-10" stroke={green} />
      <path d={CABLES} stroke={green} strokeLinejoin="round" />
      <path className="packets" d={CABLES} stroke={green} strokeWidth="9" strokeLinecap="round" strokeDasharray="0 32" strokeDashoffset="-16" />
      <g stroke={green} fill={paper} strokeLinecap="round" strokeLinejoin="round">
        <path d="M198 47V30m124 17V30" />
        <rect x="182" y="47" width="156" height="42" rx="5" /><path d="M182 61h156M273 73h12m8 0h12m8 0h12" />
        {[84, 312].map((x) => (
          <g key={x} transform={`translate(${x} 145)`}>
            <rect width="124" height="40" rx="4" /><path d="M0 10h124" />
            {[11, 29, 47, 65, 83].map((port) => <rect key={port} x={port} y="18" width="12" height="13" />)}
            <circle cx="110" cy="24.5" r="3" fill={green} stroke="none" />
          </g>
        ))}
        <path d="M139 118v-8a7 7 0 0 1 14 0v8z" fill="var(--net-back)" /><rect x="134" y="115" width="24" height="20" rx="3" />
        <path d="M146 123v5" /><circle cx="146" cy="123" r="1.5" fill={green} />
        {[49, 161, 297, 409].map((x) => (
          <g key={x} transform={`translate(${x} 246)`}>
            <path d="M26 38h10v11h10v4H16v-4h10z" /><rect width="62" height="40" rx="3" />
            <rect x="6" y="6" width="50" height="25" rx="1" fill="var(--net-back)" /><path d="M28 36h6" />
          </g>
        ))}
      </g>
      <g fill={green}><circle cx="195" cy="75" r="2.5" /><circle cx="205" cy="75" r="2.5" /></g>
    </>
  );
}

const ART = { blocks: [Blocks, '#263acb'], radar: [Radar, '#171821'], topology: [Topology, 'var(--net-back)'] };

export default function ExperienceArt({ name }) {
  const [Drawing, background] = ART[name];
  return (
    <svg className={`job-art ${name}`} viewBox="0 0 520 340" fill="none" strokeWidth="2" style={{ background }} aria-hidden="true"><Drawing /></svg>
  );
}
