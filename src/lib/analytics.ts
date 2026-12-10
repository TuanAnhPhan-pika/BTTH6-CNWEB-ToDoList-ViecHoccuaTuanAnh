type TodoEvent =
  | { name: 'add_task'; title_length: number }
  | { name: 'task_invalid'; reason: 'empty' | 'too_long' }
  | { name: 'complete_task' }
  | { name: 'delete_task'; was_done: boolean }
  | { name: 'change_filter'; filter: 'all' | 'active' | 'done' };

const config = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID,
};

async function connectAnalytics() {
  if (!config.apiKey || !config.appId || !config.projectId || !config.measurementId) {
    return null;
  }

  const [appSdk, analyticsSdk] = await Promise.all([
    import('@firebase/app'),
    import('@firebase/analytics'),
  ]);

  if (!(await analyticsSdk.isSupported())) {
    return null;
  }

  const app = appSdk.getApps().find((item) => item.name === 'todo-analytics')
    ?? appSdk.initializeApp(config, 'todo-analytics');
  const analytics = analyticsSdk.initializeAnalytics(app, {
    config: {
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
    },
  });

  return { analytics, logEvent: analyticsSdk.logEvent };
}

let connection: ReturnType<typeof connectAnalytics> | undefined;

function getConnection() {
  connection ??= connectAnalytics().catch(() => null);
  return connection;
}

export function startTodoAnalytics() {
  void getConnection();
}

export function trackTodoEvent(event: TodoEvent) {
  const { name, ...parameters } = event;
  void getConnection().then((client) => {
    if (!client) return;

    const debug = new URLSearchParams(window.location.search).get('analytics_debug') === '1';
    client.logEvent(client.analytics, name, debug ? { ...parameters, debug_mode: true } : parameters);
  }).catch(() => {
    // Analytics failures must not interrupt the Todo interface.
  });
}
