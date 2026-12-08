import { db } from '#lib/db';
export const users = () => db.query('select * from users');
