provider "aws" {
  region = "us-west-2"
}

resource "aws_s3_bucket" "enterprise_app_bucket" {
  bucket = "your-s3-bucket"
  acl    = "private"
}

resource "aws_instance" "app_instance" {
  ami           = "ami-0c55b159cbfafe1f0"
  instance_type = "t2.micro"
  tags = {
    Name = "EnterpriseAppInstance"
  }
}

resource "aws_rds_instance" "enterprise_db" {
  allocated_storage    = 20
  engine               = "postgres"
  engine_version       = "13.3"
  instance_class       = "db.t2.micro"
  name                 = "enterprise"
  username             = "username"
  password             = "password"
  publicly_accessible  = false
  skip_final_snapshot  = true
}