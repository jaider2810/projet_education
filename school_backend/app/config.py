class Config:
    SECRET_KEY = "secret"
    SQLALCHEMY_DATABASE_URI = "mysql+pymysql://root:@localhost/school_platform"
    SQLALCHEMY_TRACK_MODIFICATIONS = False
    JWT_SECRET_KEY = "jwt-secret"