FROM openjdk:17-jdk-slim

WORKDIR /app

# Copy Maven files
COPY pom.xml .
COPY src ./src

# Install Maven
RUN apt-get update && apt-get install -y maven && rm -rf /var/lib/apt/lists/*

# Build the application
RUN mvn clean install -DskipTests

# Expose port
EXPOSE 8080

# Run the application
CMD ["mvn", "exec:java", "-Dexec.mainClass=com.turingmind.Main"]
