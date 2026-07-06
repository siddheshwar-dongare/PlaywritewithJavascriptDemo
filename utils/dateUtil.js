function now() {
  return new Date();
}

function iso() {
  return now().toISOString();
}

function fileTimestamp() {
  return iso().replace(/[:.]/g, '-');
}

function localeString() {
  return now().toLocaleString();
}

module.exports = {
  now,
  iso,
  fileTimestamp,
  localeString
};
