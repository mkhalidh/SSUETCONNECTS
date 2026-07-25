package com.example.springblog.env;

public class JwtEnvironment {
    public static final String JWT_SECRET_KEY =
        System.getenv().getOrDefault("JWT_SECRET", "dev-only-insecure-secret-change-me");
}
