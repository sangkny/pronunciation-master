import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { llmManager } from './services/llmManager.js';
import { dbManager } from './services/dbManager.js';
import { monitoringService } from './services/monitoringService.js';
import { verifyToken } from './middleware/authMiddleware.js';
import { monitoringMiddleware } from './middleware/monitoringMiddleware.js';
import { tierRateLimiter } from './middleware/tierRateLimiter.js';
import { initRateLimitRedis } from './middleware/rateLimitMiddleware.js';
import { metricsHandler, setDbConnected } from './services/prometheusMetrics.js';
import ontologyRouter from './routes/ontology.js';
import aomdRouter from './routes/aomd.js';
import scoringRouter from './routes/scoring.js';
import authRouter from './routes/auth.js';
import subscriptionRouter from './routes/subscription.js';
import analyticsRouter from './routes/analytics.js';
import i18nRouter from './routes/i18n.js';
import stripeRouter from './routes/stripe.js';
import stripeStatusRouter from './routes/stripeStatus.js';
import notificationsRouter from './routes/notifications.js';
import sttRouter from './routes/stt.js';
import ssoRouter from './routes/sso.js';
import customOntologyRouter from './routes/customOntology.js';
import monitoringRouter from './routes/monitoring.js';
import teamsRouter from './routes/teams.js';
import apiKeysRouter from './routes/apiKeys.js';
import audioAnalysisRouter from './routes/audio-analysis.js';
import analysisRouter from './routes/analysis.js';
import { gemma4NativeAudioService } from './services/gemma4NativeAudioService.js';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(monitoringMiddleware);

app.use('/api/stripe/webhook', express.raw({ type: 'application/json' }), stripeRouter);

app.use(express.json({ limit: '10mb' }));

app.get('/health', (req, res) => {
  res.json({ status: 'healthy', database: dbManager.isConnected });
});

app.get('/api/health', (req, res) => {
  res.json({
    status: 'healthy',
    database: dbManager.isConnected,
    environment: process.env.NODE_ENV || 'development',
  });
});

app.get('/metrics', metricsHandler);

app.use(verifyToken);
app.use('/api', tierRateLimiter);

app.use('/api/auth', authRouter);
app.use('/api/i18n', i18nRouter);
app.use('/api/stripe', stripeStatusRouter);
app.use('/api/sso', ssoRouter);
app.use('/api/monitoring', monitoringRouter);
app.use('/api/ontology', ontologyRouter);
app.use('/api/custom-ontology', customOntologyRouter);
app.use('/api/aomd', aomdRouter);
app.use('/api/scoring', scoringRouter);
app.use('/api/stt', sttRouter);
app.use('/api/audio', audioAnalysisRouter);
app.use('/api/analysis', analysisRouter);
app.use('/api/subscription', subscriptionRouter);
app.use('/api/analytics', analyticsRouter);
app.use('/api/notifications', notificationsRouter);
app.use('/api/teams', teamsRouter);
app.use('/api/api-keys', apiKeysRouter);

app.post('/api/mission/generate-by-scenario', async (req, res) => {
  try {
    const { scenario, category, count = 5 } = req.body;
    const result = await llmManager.generateScenarioBasedMissions({
      scenario, category, count
    });
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

async function startServer() {
  try {
    await dbManager.initializeDatabase();
    setDbConnected(dbManager.isConnected);
    await initRateLimitRedis();
  } catch (error) {
    console.error('Database initialization failed:', error.message);
    process.exit(1);
  }

  app.use((err, req, res, next) => {
    monitoringService.captureError(err, { path: req.path, method: req.method });
    console.error('Unhandled error:', err);
    res.status(500).json({ success: false, error: 'Internal server error' });
  });

  app.listen(PORT, '0.0.0.0', async () => {
    console.log(`Server running on port ${PORT}`);
    try {
      const audioInfo = await gemma4NativeAudioService.getInfo();
      console.log(
        `Native audio: enabled=${audioInfo.enableAudio} vLLM=${audioInfo.vllm.available} whisper=${audioInfo.whisper.configured}`
      );
    } catch (err) {
      console.warn('Native audio health check skipped:', err.message);
    }
  });
}

startServer();
