FROM maven:3.9-eclipse-temurin-21 AS build
WORKDIR /workspace

COPY pom.xml .
COPY platform ./platform
COPY services ./services

RUN mvn -B -q -pl services/directory-service -am package -DskipTests

FROM eclipse-temurin:21-jre-jammy

RUN groupadd -r swasthlink && useradd -r -g swasthlink swasthlink
WORKDIR /app
COPY --from=build /workspace/services/directory-service/target/*.jar app.jar
USER swasthlink

EXPOSE 8082

ENTRYPOINT ["java", "-XX:MaxRAMPercentage=75.0", "-jar", "app.jar"]
