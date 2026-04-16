from datetime import datetime
from pymongo import MongoClient
from flask import current_app


class MongoService:
    @staticmethod
    def get_db():
        client = MongoClient(current_app.config['MONGO_URI'])
        return client.get_default_database()

    @staticmethod
    def log_event(collection_name: str, payload: dict):
        db = MongoService.get_db()
        payload['created_at'] = datetime.utcnow()
        db[collection_name].insert_one(payload)

    @staticmethod
    def get_recent(collection_name: str, limit: int = 10):
        db = MongoService.get_db()
        docs = list(db[collection_name].find({}, {'_id': 0}).sort('created_at', -1).limit(limit))
        for doc in docs:
            if 'created_at' in doc:
                doc['created_at'] = doc['created_at'].isoformat()
        return docs
