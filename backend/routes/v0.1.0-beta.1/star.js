/**
 * @file Defines the route for getting the stars data
 * @author Samuel Batchelor
 */

import createRouter from "./base.js";

// Import the CRUD functions from the controller
import {
  createStar,
  getStars,
  getStar,
  updateStar,
  deleteStar,
  headStar,
  headStars
} from "../../controllers/v0.1.0-beta.1/star.js";

// Import the POST and PUT validation middleware
import {
  validatePostStar,
  validatePutStar,
  validatePatchStar
} from "../../middleware/validation/star.js";

// Import the rbac middleware
import rbac from "../../middleware/rbac/rbac.js"

// Import the rate limiting middleware
import { 
  getLimit,                                                                            
  headLimit,                                                              
  cudLimit,
  optionsLimit
} from "../../middleware/limiting/limit.js";

import auth from "../../middleware/auth.js";
/**
 * Controller object for the star model
 * @type {Object}
 * @property {Function} get - Getting all stars
 * @property {Function} getById - Getting a star by ID
 * @property {Function} create - Creating a star
 * @property {Function} update - Updating a star
 * @property {Function} delete - Deleting a star
 */

const starController = {
  get: getStars,
  getById: getStar,
  create: createStar,
  update: updateStar,
  delete: deleteStar,
  head: headStars,
  headById: headStar
};

/**
 * Creates an Express router for the endpoints of the Star model
 * @type {Function}
 */

const starRouter = createRouter(
  starController,
  getLimit,
  headLimit,
  cudLimit,
  optionsLimit,
  validatePostStar,
  rbac,
  validatePutStar,
  validatePatchStar,
  auth
);

export default starRouter;
