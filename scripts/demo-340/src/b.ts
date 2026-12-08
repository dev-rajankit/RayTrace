import { db } from '#lib/db';
export const orders = () => db.query('select * from orders');
