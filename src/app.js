const express = require('express');
const helmet = require('helmet');
const compression = require('compression');
const cors = require('cors');

const pageRoutes = require('./routes/pageRoutes');
const apiRoutes = require('./routes/apiRoutes');
const logger = require('./middleware/logger');
const notFound = require('./middleware/notFound');
const errorHandler = require('./middleware/errorHandler');

const app = express();

// Core middleware stack for a small production-ready API starter.
app.use(helmet());
app.use(cors());
app.use(compression());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(logger);

// Route registration.
app.use('/', pageRoutes);
app.use('/api', apiRoutes);

// Error handling must come after all routes.
app.use(notFound);
app.use(errorHandler);

module.exports = app;
