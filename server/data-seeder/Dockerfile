# Stage 1: Build
FROM maven:3.9.9-eclipse-temurin-21 AS build
WORKDIR /app
COPY pom.xml .
RUN mvn dependency:go-offline -B
COPY src ./src
RUN mvn package -DskipTests -B

# Stage 2: Run (chay mot lan, seed xong thi container tu thoat)
FROM eclipse-temurin:21-jre-alpine
WORKDIR /app
COPY --from=build /app/target/data-seeder.jar app.jar
ENTRYPOINT ["java", "-Dfile.encoding=UTF-8", "-jar", "app.jar"]
