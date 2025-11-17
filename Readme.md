<h1 align="center">github-repos-graphql-server</h1>

<p align="center">
    <img src="https://img.shields.io/badge/Version-1.0.0-green" alt="Latest Stable Version">
</p>

<!-- TOC -->
* [Description](#description)
    * [Key Features](#key-features)
* [Technologies Used](#technologies-used)
* [Installation and Setup](#installation-and-setup)
    * [1. Configure environment variables](#1-configure-environment-variables)
    * [2. Install dependencies](#2-install-dependencies)
    * [3. Run in development mode](#3-run-in-development-mode)
* [GraphQL API Overview](#graphql-api-overview)
    * [Repositories list](#repositories-list)
    * [Repository details](#repository-details)
* [Concurrency Control](#concurrency-control)
* [Frontend integration](#frontend-integration)
<!-- TOC -->

## Description

A Node.js + Apollo GraphQL server that exposes a unified API to inspect
multiple GitHub repositories.

The server connects to the GitHub REST API using a personal access token
and provides two main capabilities:

- Fetch **list of repositories** (name, size, owner).
- Fetch **detailed information** for a single repository, including:
    - public/private flag
    - total number of files
    - content of one `.yml` / `.yaml` file
    - active webhooks configured on the repository

The implementation respects the requirement to **scan at most two
repositories in parallel** when querying multiple repos.

### Key Features

- 🧩 **Apollo GraphQL Server** – strongly-typed schema for repositories and details.
- 🔐 **GitHub integration** – uses a GitHub Personal Access Token (PAT) for authenticated API calls.
- ⚙️ **Configurable repositories** – list of repos is defined via environment variables.
- 🚦 **Concurrency limit** – custom promise pool ensures that at most **2 repositories** are scanned in parallel.
- 🧪 **Developer-friendly** – easy to run locally with Apollo Sandbox UI.

---

## Technologies Used

- **Node.js & TypeScript** – core runtime and type safety.
- **Apollo Server** – GraphQL server implementation.
- **GraphQL** – query language and schema definition.
- **Axios** – HTTP client for GitHub API calls.
- **dotenv** – environment variables management.

---

## Installation and Setup

### 1. Configure environment variables

Create a `.env` file in the project root (you can base it on `.env.example` if present):

```bash
cp .env.example .env  # if example exists
# then edit .env
```


| **Variable**         | **Description**                                 |
|----------------------|-------------------------------------------------|
| GITHUB_TOKEN         | GitHub Personal Access Token (read-only access) |                                                                             |
| GITHUB_OWNER         | Owner of repositories (user or organization)    |
| REPOS                | Comma-separated list of repository names        |


### 2. Install dependencies

```bash
npm install
```
                     
### 3. Run in development mode

```bash
npm run dev
```                                  
You should see:
```
Server ready at http://localhost:4000/
```
Open the URL in your browser to access Apollo Sandbox for testing queries.

## GraphQL API Overview

### Repositories list
```graphql
query GetRepositories {
  repositories {
    name
    size
    owner
  }
}
```
### Repository details
```graphql
query GetRepoDetails($name: String!) {
  repository(name: $name) {
    name
    size
    owner
    isPrivate
    filesCount
    ymlFileContent
    webhooks {
      id
      url
      active
      events
    }
  }
}
```
Example variables:
```json
{
  "name": "example-repo"
}
```

## Concurrency Control

The server limits repository scanning to maximum 2 parallel tasks.

```ts
runWithLimit(tasks, 2);
```
This prevents overload and respects GitHub API rate limits.

## Frontend integration

For frontend integration, configure Apollo Client to target:
http://localhost:4000/graphql

