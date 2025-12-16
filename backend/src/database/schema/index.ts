import { posts } from './posts.schema';
import * as auth from './auth.schema';

export const schema = {
  posts,
  ...auth,
};

export type Schema = typeof schema;
