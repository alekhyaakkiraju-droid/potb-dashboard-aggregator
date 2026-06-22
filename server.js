const express = require('express');
const app = express();
app.get('/health', (_, res) => res.json({ status: 'ok', service: 'dashboard-aggregator' }));
app.listen(8080, () => console.log('dashboard-aggregator on 8080'));
