provider "aws" {
  region = "us-west-2"
}

resource "aws_s3_bucket" "enterprise_app" {
  bucket = "enterprise-app-bucket"
  acl    = "private"
}

resource "aws_rds_cluster" "enterprise_db" {
  cluster_identifier = "enterprise-db-cluster"
  engine             = "aurora-postgresql"
  master_username    = "admin"
  master_password    = "yourpassword"
  skip_final_snapshot = true
}

resource "kubernetes_namespace" "enterprise_app" {
  metadata {
    name = "enterprise-app"
  }
}

resource "kubernetes_secret" "db_credentials" {
  metadata {
    name = "db-credentials"
    namespace = kubernetes_namespace.enterprise_app.metadata[0].name
  }
  data = {
    database-url = base64encode("postgres://admin:yourpassword@enterprise-db-cluster.cluster-xxxxxx.us-west-2.rds.amazonaws.com:5432/enterprise")
  }
}