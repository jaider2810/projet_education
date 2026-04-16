use('school_platform_nosql');

db.createCollection('activity_logs');
db.createCollection('course_events');
db.createCollection('enrollment_events');

db.activity_logs.insertMany([
  {
    type: 'system_bootstrap',
    message: 'MongoDB listo para actividad del sistema',
    created_at: new Date()
  }
]);
