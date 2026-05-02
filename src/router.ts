import {Router} from 'express'
import { body, param } from 'express-validator'
import { createProduct, deleteProduct, getProductById, getProducts, updateAvailability, updateProduct } from './handlers/product'
import { handleInputErrors } from './middleware';

const router =Router()
/**
 * @swagger
 * components:
 *      schemas:
 *          Product:
 *              type: object
 *              properties:
 *                  id:
 *                      type: integer
 *                      description: The Product ID         
 *                      example: 1
 *                  name:
 *                      type: integer
 *                      description: The product name
 *                      example: Monitor Curvo
 *                  price:
 *                      type: number
 *                      description: The product price
 *                      example: 300
 *                  availability:
 *                      type: boolean
 *                      description:  The product availability
 *                      example: true
 */

/**
 * @swagger
 * /api/products:
 *      get:
 *          summary: Get a list of products
 *          tags: 
 *              - Products
 *          description: Return a list of products
 *          responses:
 *              200:
 *                  description: Successful response
 *                  content:
 *                      application/json:
 *                          schema:
 *                              type: array
 *                              items:
 *                                  $ref: '#/components/schemas/Product'
 * 
 */


// Routing
router.get('/',getProducts);

/**
 * @swagger
 * /api/products/{id}:
 *      get:
 *          summary: Get a product by ID
 *          tags: 
 *              - Products
 *          description: Return a product base on its unique ID
 *          parameters: 
 *            - in: path
 *              name: id
 *              description: The ID on the product to retrieve
 *              required: true
 *              schema:
 *                  type: integer
 *          responses:
 *              200:
 *                  description: Successful Response
 *                  content: 
 *                      application/json:
 *                          schema:
 *                              $ref: '#/components/schemas/Product'
 *              404:
 *                  description: Not found
 *              400:
 *                  description: Bad Request - Invalid ID
 */

router.get('/:id',
    param('id').isInt().withMessage("Id no válido"),
    handleInputErrors,
    getProductById
);

/**
 * @swagger
 * /api/products:
 *  post:
 *      summary: Creates a new product
 *      tags:
 *          - Products
 *      description: Returns a new record in the database
 *      requestBody:
 *          required: true
 *          content: 
 *              application/json: 
 *                  schema:
 *                      type: object
 *                      properties:
 *                          name:
 *                              type: string
 *                              example: "MONITO CURVO 49 PULGADAS"
 *                          price:
 *                              type: number
 *                              example: 200
 *      responses:
 *          201:
 *              description: Successful response
 *              content: 
 *                  application/json:
 *                      schema:
 *                          $ref: '#/components/schemas/Product'
 *          400:
 *              description: Bad Request - Invalid Data
 */

router.post('/',
    // Validator
    body("name")
    .notEmpty()
    .withMessage("El nombre de Producto no puede ir vacio"),
    body("price")
    .isNumeric()
    .withMessage("Valor no válido")
    .notEmpty()
    .withMessage("El precio de Producto no puede ir vacio")
    .custom(value => value > 0)
    .withMessage("Precio no válido"),
    handleInputErrors,
    createProduct
);

/**
 * @swagger
 * /api/product/{id}:
 *  put:
 *      summary: Updates a product with user input
 *      tags:
 *          - Products
 *      description: Returns the updated product
 *      parameters: 
 *            - in: path
 *              name: id
 *              description: The ID on the product to retrieve
 *              required: true
 *              schema:
 *                  type: integer
 *      requestBody:
 *          required: true
 *          content: 
 *              application/json: 
 *                  schema:
 *                      type: object
 *                      properties:
 *                          name:
 *                              type: string
 *                              example: "MONITO CURVO 49 PULGADAS"
 *                          price:
 *                              type: number
 *                              example: 200
 *                          availability:
 *                              type: boolean
 *                              example: true
 *      responses:
 *          200:
 *              description: Successful response
 *              content: 
 *                  application/json:
 *                      schema:
 *                          $ref: '#/components/schemas/Product'
 *          400:
 *              description: Bad Request - Invalid ID or Invalid input data
 *          404:
 *              description: Product no found
 *              
 */
router.put('/:id', 
    param('id').isInt().withMessage("Id no válido"),
    body("name")
    .notEmpty()
    .withMessage("El nombre de Producto no puede ir vacio"),
    body("price")
    .isNumeric()
    .withMessage("Valor no válido")
    .notEmpty()
    .withMessage("El precio de Producto no puede ir vacio")
    .custom(value => value > 0)
    .withMessage("Precio no válido"),
    body('availability')
    .isBoolean()
    .withMessage("Valor para disponibilidad no válido"),
    handleInputErrors,
    updateProduct
)

/**
 * @swagger
 * /api/product/{id}:
 *  patch:
 *      summary: Update product Availibity
 *      tags:
 *          - Products
 *      parameters: 
 *            - in: path
 *              name: id
 *              description: The ID on the product to retrieve
 *              required: true
 *              schema:
 *                  type: integer
 *      responses:
 *          200:
 *              description: Successful response
 *              content: 
 *                  application/json:
 *                      schema:
 *                          $ref: '#/components/schemas/Product'
 *          400:
 *              description: Bad Request - Invalid ID 
 *          404:
 *              description: Product no found
 */

router.patch('/:id',
    param('id').isInt().withMessage("Id no válido"),
    handleInputErrors,
    updateAvailability
)

/**
 * @swagger
 * /api/product/{id}:
 *  delete:
 *      summary: delete a product by a given ID
 *      tags:
 *          - Products
 *      description: Returns a confirmation message
 *      parameters: 
 *            - in: path
 *              name: id
 *              description: The ID on the product to retrieve
 *              required: true
 *              schema:
 *                  type: integer
 *      responses:
 *          200:
 *              description: Successful response
 *              content:
 *                  application/json:
 *                      schema:
 *                          type: string
 *                          value: 'Producto Eliminado'
 *          400:
 *              description: Bad Request - Invalid ID
 *          404:
 *              description: Product Not Found
 * 
 */

router.delete('/:id',
    param('id').isInt().withMessage("Id no válido"),
    handleInputErrors,
    deleteProduct
)

export default router

