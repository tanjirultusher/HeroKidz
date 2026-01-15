"use server";

import {collections, dbConnect} from '@/lib/dbConnect';

export const getProducts = async () => {
    const productsCollection = dbConnect(collections.PRODUCTS);
    const products = await productsCollection.find({}).toArray();
    return products;
};

import { ObjectId } from "mongodb";

export const getSingleProduct = async (id) => {
  // Check if id exists and has the correct length for MongoDB ObjectId
  if(!id || typeof id !== 'string' || id.length !== 24) {
    return {};
  }

  const query = {_id: new ObjectId(id)};
  const productsCollection = dbConnect(collections.PRODUCTS);
  const product = await productsCollection.findOne(query);
  return { ...product, _id: product._id.toString() } || {};
};