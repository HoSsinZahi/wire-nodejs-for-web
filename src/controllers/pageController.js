function getHomePage(req, res) {
  res.status(200).json({
    message: 'Welcome to the Jile School Wire Node.js for Web starter.',
    project: 'wire-nodejs-for-web'
  });
}

function getAboutPage(req, res) {
  res.status(200).json({
    project: 'wire-nodejs-for-web',
    description: 'A modern Node.js starter built with Express.js and clean architecture principles.',
    challenge: 'Jile School Challenge - Day 5 Junior'
  });
}

module.exports = {
  getHomePage,
  getAboutPage
};
