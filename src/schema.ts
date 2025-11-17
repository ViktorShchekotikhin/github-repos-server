import { gql } from "graphql-tag";
export const typeDefs = gql`
  type Repository {
    name: String!
    size: Int!
    owner: String!
  }

  type Webhook {
    id: ID!
    url: String!
    active: Boolean!
    events: [String!]!
  }

  type RepoDetails {
    name: String!
    size: Int!
    owner: String!
    isPrivate: Boolean!
    filesCount: Int!
    ymlFileContent: String
    webhooks: [Webhook!]!
  }

  type Query {
    repositories: [Repository!]!
    repository(name: String!): RepoDetails
  }
`;
