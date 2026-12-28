# Taskflow – CI/CD Automation Using Jenkins and Docker

![CI/CD](https://img.shields.io/badge/CI%2FCD-Jenkins-red)
![Docker](https://img.shields.io/badge/Containerization-Docker-blue)
![GitHub](https://img.shields.io/badge/Source-GitHub-black)
![Status](https://img.shields.io/badge/Build-Success-brightgreen)

## 1. Project Overview

This project demonstrates the implementation of a Continuous Integration and Continuous Deployment (CI/CD) pipeline using Jenkins and Docker.

The objective is to automate the process of building, testing, and deploying a web application whenever changes are pushed to a GitHub repository.

For this project, an existing Taskflow web application was used. Jenkins was configured to retrieve the application source code from GitHub and execute the pipeline stages automatically.

Docker was used to package the application into a container image, making the deployment process consistent and portable.

## 2. Objectives

- Understand the fundamentals of CI/CD automation.
- Configure Jenkins for automated pipeline execution.
- Integrate Jenkins with a GitHub repository.
- Create a Jenkinsfile using Declarative Pipeline syntax.
- Automate application build and testing stages.
- Build and deploy the application using Docker.
- Understand how source code changes can trigger pipeline execution.

## 3. Technologies and Tools Used

| Technology | Purpose |
|---|---|
| Jenkins | CI/CD pipeline automation |
| Docker | Application containerization |
| Git | Version control |
| GitHub | Source code repository |
| HTML | Web application structure |
| CSS | Application styling |
| JavaScript | Application functionality |
| Windows | Jenkins execution environment |

## 4. Project Structure

```text
taskflow-jenkins-docker-cicd/
│
├── Dockerfile
├── Jenkinsfile
├── index.html
├── style.css
├── app.js
└── README.md
```

### File Description

- **Dockerfile:** Contains instructions to create the Docker image for the application.
- **Jenkinsfile:** Defines the automated CI/CD pipeline and its execution stages.
- **index.html:** Provides the structure of the Taskflow application.
- **style.css:** Defines the visual appearance and styling.
- **app.js:** Handles the application's JavaScript functionality.
- **README.md:** Documents the project, implementation and execution process.

## 5. CI/CD Architecture

The pipeline follows this workflow:

```text
       Developer
           |
           v
    Update Application
           |
           v
      Git Repository
        (GitHub)
           |
           v
         Jenkins
           |
           v
      Checkout SCM
           |
           v
     Build Stage
    Docker Image
           |
           v
      Test Stage
   Image Validation
           |
           v
     Deploy Stage
   Docker Container
           |
           v
    Running Web App
           |
           v
       Deployment
       Successful
```

## 6. Implementation Process

### Step 1: GitHub Repository Creation

A GitHub repository named `taskflow-jenkins-docker-cicd` was created to maintain the application source code and CI/CD configuration files.

The application files, Dockerfile and Jenkinsfile were uploaded to the repository using Git commands.

### Step 2: Jenkins Installation and Configuration

Jenkins was installed and configured in the Windows environment.

The initial setup included:

- Creating the Jenkins administrator account.
- Installing the suggested plugins.
- Accessing the Jenkins dashboard.
- Creating a new Pipeline job.

### Step 3: GitHub Integration

The Jenkins Pipeline job was connected to the GitHub repository.

The following configuration was used:

- SCM: Git
- Repository: `https://github.com/saipravallika89/taskflow-jenkins-docker-cicd.git`
- Branch: `main`
- Script Path: `Jenkinsfile`

Poll SCM was configured to check the repository periodically for changes.

### Step 4: Docker Configuration

A Dockerfile was included in the project to define the application image.

Docker was used to package the web application into a container image, which could then be used to run the application.

### Step 5: Jenkins Pipeline Creation

A Jenkinsfile was created using Declarative Pipeline syntax.

The pipeline consists of three main stages:

#### A. Build Stage

The Build stage creates a Docker image using the Dockerfile available in the project directory.

The image is named:

`taskflow-app`

Command executed:

```bash
docker build -t taskflow-app .
```

#### B. Test Stage

The Test stage checks whether the Docker image was successfully created and is available locally.

Command executed:

```bash
docker image inspect taskflow-app
```

If the image is available, the test stage completes successfully.

#### C. Deploy Stage

The Deploy stage removes any previously running container with the same name and starts a new container using the newly built image.

Commands executed:

```bash
docker rm -f taskflow-container 2>NUL

docker run -d --name taskflow-container -p 8081:80 taskflow-app
```

The application is exposed on port 8081 of the host machine.

## 7. Jenkins Pipeline Configuration

The Jenkins pipeline was configured to retrieve the Jenkinsfile directly from the GitHub repository.

Poll SCM was enabled with the following schedule:

```text
H/2 * * * *
```

This checks the repository approximately every two minutes for changes.

The pipeline can also be executed manually using the **Build Now** option in Jenkins.

## 8. Pipeline Execution Results

After configuring the pipeline, Jenkins successfully retrieved the source code from GitHub and executed all the pipeline stages.

The successful execution included:

- Checkout SCM – Successful
- Build – Successful
- Test – Successful
- Deploy – Successful
- Post Actions – Successful

The pipeline completed with the message:

`CI/CD Pipeline completed successfully!`

**Build Number:** #4

**Final Status:** SUCCESS

## 9. Screenshots and Evidence

The following screenshots demonstrate the implementation and successful execution of the project.

### 9.1 GitHub Repository

The repository contains the application source code, Dockerfile, Jenkinsfile and project documentation.

![GitHub Repository](screenshots/github-repository.png)

### 9.2 Jenkins Pipeline Configuration

This screenshot demonstrates the GitHub SCM configuration, branch selection, Jenkinsfile path and Poll SCM settings.

![Jenkins Configuration](screenshots/jenkins-configuration.png)
![Jenkins Configuration](screenshots/jenkins-configuration1.png)


### 9.3 Jenkins Pipeline Execution

The Jenkins dashboard displays the successful execution of the pipeline stages.

![Successful Pipeline](screenshots/jenkins-pipeline-success.png)

### 9.4 Jenkins Console Output

The console output provides execution logs and confirms the successful completion of the CI/CD pipeline.

![Console Output](screenshots/jenkins-console.png)

### 9.5 Application Deployment

The deployed Taskflow application can be accessed through the following local URL when the Docker container is running:

`http://localhost:8081`

![Deployed Application](screenshots/application-deployed.png)

## 10. Challenges Faced and Solutions

### Challenge 1: Git Push Rejection

The initial push was rejected because the remote GitHub repository contained existing commits.

**Solution:** The remote changes were integrated using:

```bash
git pull origin main --allow-unrelated-histories
```

After resolving the merge, the local changes were pushed successfully.

### Challenge 2: Jenkins Shell Execution Error

Initially, the pipeline failed because the Jenkins agent was running on Windows, while the Jenkinsfile used the Unix `sh` command.

**Solution:** The pipeline was updated to use Windows-compatible `bat` commands.

### Challenge 3: Docker Pipeline Execution

Docker commands needed to be available to the Jenkins execution environment.

**Solution:** Docker was configured and the pipeline was executed using Windows-compatible Docker commands.

## 11. Outcome

The project successfully demonstrates the implementation of a basic CI/CD pipeline using Jenkins, GitHub and Docker.

The pipeline automates the following activities:

1. Retrieving source code from GitHub.
2. Building the Docker image.
3. Validating the generated image.
4. Deploying the application in a Docker container.

The successful execution of all pipeline stages demonstrates the basic working principles of CI/CD automation.

## 12. Conclusion

This project provided practical experience in implementing a CI/CD workflow using Jenkins and Docker.

It helped in understanding how version control, automated builds, testing and container-based deployment work together to simplify the software delivery process.

By integrating Jenkins with GitHub and Docker, the application deployment workflow became more structured and repeatable.

## 13. Repository Information

**Project Name:** Taskflow – Jenkins CI/CD with Docker

**GitHub Repository:**  
https://github.com/saipravallika89/taskflow-jenkins-docker-cicd

**Task:** DevOps Internship – Task 2

**Objective:** Create a Simple Jenkins Pipeline for CI/CD

**Tools:** Jenkins, Docker and GitHub
