import PropTypes from "prop-types";

// A dot that travels along one line during its part of the cycle, then hides until the next one.
const FlowDot = ({ path, start, seconds, cycle }) => {
  const from = start / cycle;
  const to = (start + seconds) / cycle;
  const fade = (to - from) / 8;
  const timing = { dur: `${cycle}s`, repeatCount: "indefinite" };
  return (
    <circle r="4" className="fill-ink" opacity="0">
      <animateMotion path={path} calcMode="linear" keyPoints="0;0;1;1" keyTimes={`0;${from};${to};1`} {...timing} />
      <animate attributeName="opacity" values="0;0;1;1;0;0" keyTimes={`0;${from};${from + fade};${to - fade};${to};1`} {...timing} />
    </circle>
  );
};

FlowDot.propTypes = {
  path: PropTypes.string.isRequired,
  start: PropTypes.number.isRequired,
  seconds: PropTypes.number.isRequired,
  cycle: PropTypes.number.isRequired,
};

export default FlowDot;
