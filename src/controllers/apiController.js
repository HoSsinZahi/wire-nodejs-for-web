function getStatus(req, res) {
  res.status(200).json({
    status: 'online',
    framework: 'Express',
    language: 'Node.js'
  });
}

function getLessons(req, res) {
  res.status(200).json([
    'Create a project structure before writing features.',
    'Keep routes thin and move logic into controllers.',
    'Validate inputs before processing requests.',
    'Use middleware for cross-cutting concerns.',
    'Handle errors with a centralized error handler.'
  ]);
}

module.exports = {
  getStatus,
  getLessons
};
