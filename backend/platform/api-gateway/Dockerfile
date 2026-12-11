FROM maven:3.9-eclipse-temurin-21 AS build
WORKDIR /workspace

COPY pom.xml .
COPY platform ./platform
COPY services ./services

RUN mvn -B -q -pl platform/api-gateway -am package -DskipTests

FROM eclipse-temurin:21-jre-jammy

RUN groupadd -r swasthlink && useradd -r -g swasthlink swasthlink
WORKDIR /app
COPY --from=build /workspace/platform/api-gateway/target/*.jar app.jar
USER swasthlink

EXPOSE 8080

ENTRYPOINT ["java", "-XX:MaxRAMPercentage=75.0", "-jar", "app.jar"]
