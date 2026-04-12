
/**
 * Client
**/

import * as runtime from './runtime/client.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model User
 * 
 */
export type User = $Result.DefaultSelection<Prisma.$UserPayload>
/**
 * Model WaterBody
 * 
 */
export type WaterBody = $Result.DefaultSelection<Prisma.$WaterBodyPayload>
/**
 * Model WaterBodyPassport
 * 
 */
export type WaterBodyPassport = $Result.DefaultSelection<Prisma.$WaterBodyPassportPayload>
/**
 * Model Measurement
 * 
 */
export type Measurement = $Result.DefaultSelection<Prisma.$MeasurementPayload>

/**
 * Enums
 */
export namespace $Enums {
  export const Role: {
  CLIENT: 'CLIENT',
  ADMIN: 'ADMIN',
  MODERATOR: 'MODERATOR'
};

export type Role = (typeof Role)[keyof typeof Role]


export const WaterBodyType: {
  LAKE: 'LAKE',
  RIVER: 'RIVER',
  RESERVOIR: 'RESERVOIR',
  POND: 'POND',
  SWAMP: 'SWAMP'
};

export type WaterBodyType = (typeof WaterBodyType)[keyof typeof WaterBodyType]


export const WaterQuality: {
  EXCELLENT: 'EXCELLENT',
  GOOD: 'GOOD',
  SATISFACTORY: 'SATISFACTORY',
  POOR: 'POOR',
  CRITICAL: 'CRITICAL'
};

export type WaterQuality = (typeof WaterQuality)[keyof typeof WaterQuality]

}

export type Role = $Enums.Role

export const Role: typeof $Enums.Role

export type WaterBodyType = $Enums.WaterBodyType

export const WaterBodyType: typeof $Enums.WaterBodyType

export type WaterQuality = $Enums.WaterQuality

export const WaterQuality: typeof $Enums.WaterQuality

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient({
 *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
 * })
 * // Fetch zero or more Users
 * const users = await prisma.user.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://pris.ly/d/client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient({
   *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
   * })
   * // Fetch zero or more Users
   * const users = await prisma.user.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://pris.ly/d/client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/orm/prisma-client/queries/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>

  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.user`: Exposes CRUD operations for the **User** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Users
    * const users = await prisma.user.findMany()
    * ```
    */
  get user(): Prisma.UserDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.waterBody`: Exposes CRUD operations for the **WaterBody** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more WaterBodies
    * const waterBodies = await prisma.waterBody.findMany()
    * ```
    */
  get waterBody(): Prisma.WaterBodyDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.waterBodyPassport`: Exposes CRUD operations for the **WaterBodyPassport** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more WaterBodyPassports
    * const waterBodyPassports = await prisma.waterBodyPassport.findMany()
    * ```
    */
  get waterBodyPassport(): Prisma.WaterBodyPassportDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.measurement`: Exposes CRUD operations for the **Measurement** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Measurements
    * const measurements = await prisma.measurement.findMany()
    * ```
    */
  get measurement(): Prisma.MeasurementDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 7.6.0
   * Query Engine version: 75cbdc1eb7150937890ad5465d861175c6624711
   */
  export type PrismaVersion = {
    client: string
    engine: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import Bytes = runtime.Bytes
  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    User: 'User',
    WaterBody: 'WaterBody',
    WaterBodyPassport: 'WaterBodyPassport',
    Measurement: 'Measurement'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]



  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "user" | "waterBody" | "waterBodyPassport" | "measurement"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      User: {
        payload: Prisma.$UserPayload<ExtArgs>
        fields: Prisma.UserFieldRefs
        operations: {
          findUnique: {
            args: Prisma.UserFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.UserFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findFirst: {
            args: Prisma.UserFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.UserFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findMany: {
            args: Prisma.UserFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          create: {
            args: Prisma.UserCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          createMany: {
            args: Prisma.UserCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.UserCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          delete: {
            args: Prisma.UserDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          update: {
            args: Prisma.UserUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          deleteMany: {
            args: Prisma.UserDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.UserUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.UserUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          upsert: {
            args: Prisma.UserUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          aggregate: {
            args: Prisma.UserAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUser>
          }
          groupBy: {
            args: Prisma.UserGroupByArgs<ExtArgs>
            result: $Utils.Optional<UserGroupByOutputType>[]
          }
          count: {
            args: Prisma.UserCountArgs<ExtArgs>
            result: $Utils.Optional<UserCountAggregateOutputType> | number
          }
        }
      }
      WaterBody: {
        payload: Prisma.$WaterBodyPayload<ExtArgs>
        fields: Prisma.WaterBodyFieldRefs
        operations: {
          findUnique: {
            args: Prisma.WaterBodyFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WaterBodyPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.WaterBodyFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WaterBodyPayload>
          }
          findFirst: {
            args: Prisma.WaterBodyFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WaterBodyPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.WaterBodyFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WaterBodyPayload>
          }
          findMany: {
            args: Prisma.WaterBodyFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WaterBodyPayload>[]
          }
          create: {
            args: Prisma.WaterBodyCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WaterBodyPayload>
          }
          createMany: {
            args: Prisma.WaterBodyCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.WaterBodyCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WaterBodyPayload>[]
          }
          delete: {
            args: Prisma.WaterBodyDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WaterBodyPayload>
          }
          update: {
            args: Prisma.WaterBodyUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WaterBodyPayload>
          }
          deleteMany: {
            args: Prisma.WaterBodyDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.WaterBodyUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.WaterBodyUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WaterBodyPayload>[]
          }
          upsert: {
            args: Prisma.WaterBodyUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WaterBodyPayload>
          }
          aggregate: {
            args: Prisma.WaterBodyAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateWaterBody>
          }
          groupBy: {
            args: Prisma.WaterBodyGroupByArgs<ExtArgs>
            result: $Utils.Optional<WaterBodyGroupByOutputType>[]
          }
          count: {
            args: Prisma.WaterBodyCountArgs<ExtArgs>
            result: $Utils.Optional<WaterBodyCountAggregateOutputType> | number
          }
        }
      }
      WaterBodyPassport: {
        payload: Prisma.$WaterBodyPassportPayload<ExtArgs>
        fields: Prisma.WaterBodyPassportFieldRefs
        operations: {
          findUnique: {
            args: Prisma.WaterBodyPassportFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WaterBodyPassportPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.WaterBodyPassportFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WaterBodyPassportPayload>
          }
          findFirst: {
            args: Prisma.WaterBodyPassportFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WaterBodyPassportPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.WaterBodyPassportFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WaterBodyPassportPayload>
          }
          findMany: {
            args: Prisma.WaterBodyPassportFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WaterBodyPassportPayload>[]
          }
          create: {
            args: Prisma.WaterBodyPassportCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WaterBodyPassportPayload>
          }
          createMany: {
            args: Prisma.WaterBodyPassportCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.WaterBodyPassportCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WaterBodyPassportPayload>[]
          }
          delete: {
            args: Prisma.WaterBodyPassportDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WaterBodyPassportPayload>
          }
          update: {
            args: Prisma.WaterBodyPassportUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WaterBodyPassportPayload>
          }
          deleteMany: {
            args: Prisma.WaterBodyPassportDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.WaterBodyPassportUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.WaterBodyPassportUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WaterBodyPassportPayload>[]
          }
          upsert: {
            args: Prisma.WaterBodyPassportUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$WaterBodyPassportPayload>
          }
          aggregate: {
            args: Prisma.WaterBodyPassportAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateWaterBodyPassport>
          }
          groupBy: {
            args: Prisma.WaterBodyPassportGroupByArgs<ExtArgs>
            result: $Utils.Optional<WaterBodyPassportGroupByOutputType>[]
          }
          count: {
            args: Prisma.WaterBodyPassportCountArgs<ExtArgs>
            result: $Utils.Optional<WaterBodyPassportCountAggregateOutputType> | number
          }
        }
      }
      Measurement: {
        payload: Prisma.$MeasurementPayload<ExtArgs>
        fields: Prisma.MeasurementFieldRefs
        operations: {
          findUnique: {
            args: Prisma.MeasurementFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MeasurementPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.MeasurementFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MeasurementPayload>
          }
          findFirst: {
            args: Prisma.MeasurementFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MeasurementPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.MeasurementFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MeasurementPayload>
          }
          findMany: {
            args: Prisma.MeasurementFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MeasurementPayload>[]
          }
          create: {
            args: Prisma.MeasurementCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MeasurementPayload>
          }
          createMany: {
            args: Prisma.MeasurementCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.MeasurementCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MeasurementPayload>[]
          }
          delete: {
            args: Prisma.MeasurementDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MeasurementPayload>
          }
          update: {
            args: Prisma.MeasurementUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MeasurementPayload>
          }
          deleteMany: {
            args: Prisma.MeasurementDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.MeasurementUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.MeasurementUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MeasurementPayload>[]
          }
          upsert: {
            args: Prisma.MeasurementUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MeasurementPayload>
          }
          aggregate: {
            args: Prisma.MeasurementAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateMeasurement>
          }
          groupBy: {
            args: Prisma.MeasurementGroupByArgs<ExtArgs>
            result: $Utils.Optional<MeasurementGroupByOutputType>[]
          }
          count: {
            args: Prisma.MeasurementCountArgs<ExtArgs>
            result: $Utils.Optional<MeasurementCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://pris.ly/d/logging).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Instance of a Driver Adapter, e.g., like one provided by `@prisma/adapter-planetscale`
     */
    adapter?: runtime.SqlDriverAdapterFactory
    /**
     * Prisma Accelerate URL allowing the client to connect through Accelerate instead of a direct database.
     */
    accelerateUrl?: string
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
    /**
     * SQL commenter plugins that add metadata to SQL queries as comments.
     * Comments follow the sqlcommenter format: https://google.github.io/sqlcommenter/
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   adapter,
     *   comments: [
     *     traceContext(),
     *     queryInsights(),
     *   ],
     * })
     * ```
     */
    comments?: runtime.SqlCommenterPlugin[]
  }
  export type GlobalOmitConfig = {
    user?: UserOmit
    waterBody?: WaterBodyOmit
    waterBodyPassport?: WaterBodyPassportOmit
    measurement?: MeasurementOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type WaterBodyCountOutputType
   */

  export type WaterBodyCountOutputType = {
    measurements: number
  }

  export type WaterBodyCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    measurements?: boolean | WaterBodyCountOutputTypeCountMeasurementsArgs
  }

  // Custom InputTypes
  /**
   * WaterBodyCountOutputType without action
   */
  export type WaterBodyCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WaterBodyCountOutputType
     */
    select?: WaterBodyCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * WaterBodyCountOutputType without action
   */
  export type WaterBodyCountOutputTypeCountMeasurementsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: MeasurementWhereInput
  }


  /**
   * Models
   */

  /**
   * Model User
   */

  export type AggregateUser = {
    _count: UserCountAggregateOutputType | null
    _avg: UserAvgAggregateOutputType | null
    _sum: UserSumAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  export type UserAvgAggregateOutputType = {
    id: number | null
  }

  export type UserSumAggregateOutputType = {
    id: number | null
  }

  export type UserMinAggregateOutputType = {
    id: number | null
    login: string | null
    email: string | null
    password: string | null
    avatarUrl: string | null
    role: $Enums.Role | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type UserMaxAggregateOutputType = {
    id: number | null
    login: string | null
    email: string | null
    password: string | null
    avatarUrl: string | null
    role: $Enums.Role | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type UserCountAggregateOutputType = {
    id: number
    login: number
    email: number
    password: number
    avatarUrl: number
    role: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type UserAvgAggregateInputType = {
    id?: true
  }

  export type UserSumAggregateInputType = {
    id?: true
  }

  export type UserMinAggregateInputType = {
    id?: true
    login?: true
    email?: true
    password?: true
    avatarUrl?: true
    role?: true
    createdAt?: true
    updatedAt?: true
  }

  export type UserMaxAggregateInputType = {
    id?: true
    login?: true
    email?: true
    password?: true
    avatarUrl?: true
    role?: true
    createdAt?: true
    updatedAt?: true
  }

  export type UserCountAggregateInputType = {
    id?: true
    login?: true
    email?: true
    password?: true
    avatarUrl?: true
    role?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type UserAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which User to aggregate.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Users
    **/
    _count?: true | UserCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: UserAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: UserSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: UserMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: UserMaxAggregateInputType
  }

  export type GetUserAggregateType<T extends UserAggregateArgs> = {
        [P in keyof T & keyof AggregateUser]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUser[P]>
      : GetScalarType<T[P], AggregateUser[P]>
  }




  export type UserGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserWhereInput
    orderBy?: UserOrderByWithAggregationInput | UserOrderByWithAggregationInput[]
    by: UserScalarFieldEnum[] | UserScalarFieldEnum
    having?: UserScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: UserCountAggregateInputType | true
    _avg?: UserAvgAggregateInputType
    _sum?: UserSumAggregateInputType
    _min?: UserMinAggregateInputType
    _max?: UserMaxAggregateInputType
  }

  export type UserGroupByOutputType = {
    id: number
    login: string
    email: string
    password: string
    avatarUrl: string | null
    role: $Enums.Role
    createdAt: Date
    updatedAt: Date
    _count: UserCountAggregateOutputType | null
    _avg: UserAvgAggregateOutputType | null
    _sum: UserSumAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  type GetUserGroupByPayload<T extends UserGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<UserGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof UserGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], UserGroupByOutputType[P]>
            : GetScalarType<T[P], UserGroupByOutputType[P]>
        }
      >
    >


  export type UserSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    login?: boolean
    email?: boolean
    password?: boolean
    avatarUrl?: boolean
    role?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["user"]>

  export type UserSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    login?: boolean
    email?: boolean
    password?: boolean
    avatarUrl?: boolean
    role?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["user"]>

  export type UserSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    login?: boolean
    email?: boolean
    password?: boolean
    avatarUrl?: boolean
    role?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["user"]>

  export type UserSelectScalar = {
    id?: boolean
    login?: boolean
    email?: boolean
    password?: boolean
    avatarUrl?: boolean
    role?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type UserOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "login" | "email" | "password" | "avatarUrl" | "role" | "createdAt" | "updatedAt", ExtArgs["result"]["user"]>

  export type $UserPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "User"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: number
      login: string
      email: string
      password: string
      avatarUrl: string | null
      role: $Enums.Role
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["user"]>
    composites: {}
  }

  type UserGetPayload<S extends boolean | null | undefined | UserDefaultArgs> = $Result.GetResult<Prisma.$UserPayload, S>

  type UserCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<UserFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: UserCountAggregateInputType | true
    }

  export interface UserDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['User'], meta: { name: 'User' } }
    /**
     * Find zero or one User that matches the filter.
     * @param {UserFindUniqueArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends UserFindUniqueArgs>(args: SelectSubset<T, UserFindUniqueArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one User that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {UserFindUniqueOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends UserFindUniqueOrThrowArgs>(args: SelectSubset<T, UserFindUniqueOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends UserFindFirstArgs>(args?: SelectSubset<T, UserFindFirstArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends UserFindFirstOrThrowArgs>(args?: SelectSubset<T, UserFindFirstOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Users that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Users
     * const users = await prisma.user.findMany()
     * 
     * // Get first 10 Users
     * const users = await prisma.user.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const userWithIdOnly = await prisma.user.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends UserFindManyArgs>(args?: SelectSubset<T, UserFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a User.
     * @param {UserCreateArgs} args - Arguments to create a User.
     * @example
     * // Create one User
     * const User = await prisma.user.create({
     *   data: {
     *     // ... data to create a User
     *   }
     * })
     * 
     */
    create<T extends UserCreateArgs>(args: SelectSubset<T, UserCreateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Users.
     * @param {UserCreateManyArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends UserCreateManyArgs>(args?: SelectSubset<T, UserCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Users and returns the data saved in the database.
     * @param {UserCreateManyAndReturnArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Users and only return the `id`
     * const userWithIdOnly = await prisma.user.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends UserCreateManyAndReturnArgs>(args?: SelectSubset<T, UserCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a User.
     * @param {UserDeleteArgs} args - Arguments to delete one User.
     * @example
     * // Delete one User
     * const User = await prisma.user.delete({
     *   where: {
     *     // ... filter to delete one User
     *   }
     * })
     * 
     */
    delete<T extends UserDeleteArgs>(args: SelectSubset<T, UserDeleteArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one User.
     * @param {UserUpdateArgs} args - Arguments to update one User.
     * @example
     * // Update one User
     * const user = await prisma.user.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends UserUpdateArgs>(args: SelectSubset<T, UserUpdateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Users.
     * @param {UserDeleteManyArgs} args - Arguments to filter Users to delete.
     * @example
     * // Delete a few Users
     * const { count } = await prisma.user.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends UserDeleteManyArgs>(args?: SelectSubset<T, UserDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends UserUpdateManyArgs>(args: SelectSubset<T, UserUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users and returns the data updated in the database.
     * @param {UserUpdateManyAndReturnArgs} args - Arguments to update many Users.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Users and only return the `id`
     * const userWithIdOnly = await prisma.user.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends UserUpdateManyAndReturnArgs>(args: SelectSubset<T, UserUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one User.
     * @param {UserUpsertArgs} args - Arguments to update or create a User.
     * @example
     * // Update or create a User
     * const user = await prisma.user.upsert({
     *   create: {
     *     // ... data to create a User
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the User we want to update
     *   }
     * })
     */
    upsert<T extends UserUpsertArgs>(args: SelectSubset<T, UserUpsertArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserCountArgs} args - Arguments to filter Users to count.
     * @example
     * // Count the number of Users
     * const count = await prisma.user.count({
     *   where: {
     *     // ... the filter for the Users we want to count
     *   }
     * })
    **/
    count<T extends UserCountArgs>(
      args?: Subset<T, UserCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], UserCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends UserAggregateArgs>(args: Subset<T, UserAggregateArgs>): Prisma.PrismaPromise<GetUserAggregateType<T>>

    /**
     * Group by User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends UserGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: UserGroupByArgs['orderBy'] }
        : { orderBy?: UserGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, UserGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUserGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the User model
   */
  readonly fields: UserFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for User.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__UserClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the User model
   */
  interface UserFieldRefs {
    readonly id: FieldRef<"User", 'Int'>
    readonly login: FieldRef<"User", 'String'>
    readonly email: FieldRef<"User", 'String'>
    readonly password: FieldRef<"User", 'String'>
    readonly avatarUrl: FieldRef<"User", 'String'>
    readonly role: FieldRef<"User", 'Role'>
    readonly createdAt: FieldRef<"User", 'DateTime'>
    readonly updatedAt: FieldRef<"User", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * User findUnique
   */
  export type UserFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findUniqueOrThrow
   */
  export type UserFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findFirst
   */
  export type UserFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findFirstOrThrow
   */
  export type UserFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findMany
   */
  export type UserFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Filter, which Users to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User create
   */
  export type UserCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data needed to create a User.
     */
    data: XOR<UserCreateInput, UserUncheckedCreateInput>
  }

  /**
   * User createMany
   */
  export type UserCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * User createManyAndReturn
   */
  export type UserCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * User update
   */
  export type UserUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data needed to update a User.
     */
    data: XOR<UserUpdateInput, UserUncheckedUpdateInput>
    /**
     * Choose, which User to update.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User updateMany
   */
  export type UserUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
  }

  /**
   * User updateManyAndReturn
   */
  export type UserUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
  }

  /**
   * User upsert
   */
  export type UserUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The filter to search for the User to update in case it exists.
     */
    where: UserWhereUniqueInput
    /**
     * In case the User found by the `where` argument doesn't exist, create a new User with this data.
     */
    create: XOR<UserCreateInput, UserUncheckedCreateInput>
    /**
     * In case the User was found with the provided `where` argument, update it with this data.
     */
    update: XOR<UserUpdateInput, UserUncheckedUpdateInput>
  }

  /**
   * User delete
   */
  export type UserDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Filter which User to delete.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User deleteMany
   */
  export type UserDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Users to delete
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to delete.
     */
    limit?: number
  }

  /**
   * User without action
   */
  export type UserDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
  }


  /**
   * Model WaterBody
   */

  export type AggregateWaterBody = {
    _count: WaterBodyCountAggregateOutputType | null
    _avg: WaterBodyAvgAggregateOutputType | null
    _sum: WaterBodySumAggregateOutputType | null
    _min: WaterBodyMinAggregateOutputType | null
    _max: WaterBodyMaxAggregateOutputType | null
  }

  export type WaterBodyAvgAggregateOutputType = {
    id: number | null
    latitude: number | null
    longitude: number | null
    area: number | null
    depth: number | null
  }

  export type WaterBodySumAggregateOutputType = {
    id: number | null
    latitude: number | null
    longitude: number | null
    area: number | null
    depth: number | null
  }

  export type WaterBodyMinAggregateOutputType = {
    id: number | null
    name: string | null
    type: $Enums.WaterBodyType | null
    latitude: number | null
    longitude: number | null
    area: number | null
    depth: number | null
    district: string | null
    locationDesc: string | null
    region: string | null
    description: string | null
    imageUrl: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type WaterBodyMaxAggregateOutputType = {
    id: number | null
    name: string | null
    type: $Enums.WaterBodyType | null
    latitude: number | null
    longitude: number | null
    area: number | null
    depth: number | null
    district: string | null
    locationDesc: string | null
    region: string | null
    description: string | null
    imageUrl: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type WaterBodyCountAggregateOutputType = {
    id: number
    name: number
    type: number
    latitude: number
    longitude: number
    area: number
    depth: number
    district: number
    locationDesc: number
    region: number
    description: number
    imageUrl: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type WaterBodyAvgAggregateInputType = {
    id?: true
    latitude?: true
    longitude?: true
    area?: true
    depth?: true
  }

  export type WaterBodySumAggregateInputType = {
    id?: true
    latitude?: true
    longitude?: true
    area?: true
    depth?: true
  }

  export type WaterBodyMinAggregateInputType = {
    id?: true
    name?: true
    type?: true
    latitude?: true
    longitude?: true
    area?: true
    depth?: true
    district?: true
    locationDesc?: true
    region?: true
    description?: true
    imageUrl?: true
    createdAt?: true
    updatedAt?: true
  }

  export type WaterBodyMaxAggregateInputType = {
    id?: true
    name?: true
    type?: true
    latitude?: true
    longitude?: true
    area?: true
    depth?: true
    district?: true
    locationDesc?: true
    region?: true
    description?: true
    imageUrl?: true
    createdAt?: true
    updatedAt?: true
  }

  export type WaterBodyCountAggregateInputType = {
    id?: true
    name?: true
    type?: true
    latitude?: true
    longitude?: true
    area?: true
    depth?: true
    district?: true
    locationDesc?: true
    region?: true
    description?: true
    imageUrl?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type WaterBodyAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WaterBody to aggregate.
     */
    where?: WaterBodyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WaterBodies to fetch.
     */
    orderBy?: WaterBodyOrderByWithRelationInput | WaterBodyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: WaterBodyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WaterBodies from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WaterBodies.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned WaterBodies
    **/
    _count?: true | WaterBodyCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: WaterBodyAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: WaterBodySumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: WaterBodyMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: WaterBodyMaxAggregateInputType
  }

  export type GetWaterBodyAggregateType<T extends WaterBodyAggregateArgs> = {
        [P in keyof T & keyof AggregateWaterBody]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateWaterBody[P]>
      : GetScalarType<T[P], AggregateWaterBody[P]>
  }




  export type WaterBodyGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WaterBodyWhereInput
    orderBy?: WaterBodyOrderByWithAggregationInput | WaterBodyOrderByWithAggregationInput[]
    by: WaterBodyScalarFieldEnum[] | WaterBodyScalarFieldEnum
    having?: WaterBodyScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: WaterBodyCountAggregateInputType | true
    _avg?: WaterBodyAvgAggregateInputType
    _sum?: WaterBodySumAggregateInputType
    _min?: WaterBodyMinAggregateInputType
    _max?: WaterBodyMaxAggregateInputType
  }

  export type WaterBodyGroupByOutputType = {
    id: number
    name: string
    type: $Enums.WaterBodyType
    latitude: number
    longitude: number
    area: number | null
    depth: number | null
    district: string | null
    locationDesc: string | null
    region: string
    description: string | null
    imageUrl: string | null
    createdAt: Date
    updatedAt: Date
    _count: WaterBodyCountAggregateOutputType | null
    _avg: WaterBodyAvgAggregateOutputType | null
    _sum: WaterBodySumAggregateOutputType | null
    _min: WaterBodyMinAggregateOutputType | null
    _max: WaterBodyMaxAggregateOutputType | null
  }

  type GetWaterBodyGroupByPayload<T extends WaterBodyGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<WaterBodyGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof WaterBodyGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], WaterBodyGroupByOutputType[P]>
            : GetScalarType<T[P], WaterBodyGroupByOutputType[P]>
        }
      >
    >


  export type WaterBodySelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    type?: boolean
    latitude?: boolean
    longitude?: boolean
    area?: boolean
    depth?: boolean
    district?: boolean
    locationDesc?: boolean
    region?: boolean
    description?: boolean
    imageUrl?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    passport?: boolean | WaterBody$passportArgs<ExtArgs>
    measurements?: boolean | WaterBody$measurementsArgs<ExtArgs>
    _count?: boolean | WaterBodyCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["waterBody"]>

  export type WaterBodySelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    type?: boolean
    latitude?: boolean
    longitude?: boolean
    area?: boolean
    depth?: boolean
    district?: boolean
    locationDesc?: boolean
    region?: boolean
    description?: boolean
    imageUrl?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["waterBody"]>

  export type WaterBodySelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    type?: boolean
    latitude?: boolean
    longitude?: boolean
    area?: boolean
    depth?: boolean
    district?: boolean
    locationDesc?: boolean
    region?: boolean
    description?: boolean
    imageUrl?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["waterBody"]>

  export type WaterBodySelectScalar = {
    id?: boolean
    name?: boolean
    type?: boolean
    latitude?: boolean
    longitude?: boolean
    area?: boolean
    depth?: boolean
    district?: boolean
    locationDesc?: boolean
    region?: boolean
    description?: boolean
    imageUrl?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type WaterBodyOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "type" | "latitude" | "longitude" | "area" | "depth" | "district" | "locationDesc" | "region" | "description" | "imageUrl" | "createdAt" | "updatedAt", ExtArgs["result"]["waterBody"]>
  export type WaterBodyInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    passport?: boolean | WaterBody$passportArgs<ExtArgs>
    measurements?: boolean | WaterBody$measurementsArgs<ExtArgs>
    _count?: boolean | WaterBodyCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type WaterBodyIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type WaterBodyIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $WaterBodyPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "WaterBody"
    objects: {
      passport: Prisma.$WaterBodyPassportPayload<ExtArgs> | null
      measurements: Prisma.$MeasurementPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      name: string
      type: $Enums.WaterBodyType
      latitude: number
      longitude: number
      area: number | null
      depth: number | null
      district: string | null
      locationDesc: string | null
      region: string
      description: string | null
      imageUrl: string | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["waterBody"]>
    composites: {}
  }

  type WaterBodyGetPayload<S extends boolean | null | undefined | WaterBodyDefaultArgs> = $Result.GetResult<Prisma.$WaterBodyPayload, S>

  type WaterBodyCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<WaterBodyFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: WaterBodyCountAggregateInputType | true
    }

  export interface WaterBodyDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['WaterBody'], meta: { name: 'WaterBody' } }
    /**
     * Find zero or one WaterBody that matches the filter.
     * @param {WaterBodyFindUniqueArgs} args - Arguments to find a WaterBody
     * @example
     * // Get one WaterBody
     * const waterBody = await prisma.waterBody.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends WaterBodyFindUniqueArgs>(args: SelectSubset<T, WaterBodyFindUniqueArgs<ExtArgs>>): Prisma__WaterBodyClient<$Result.GetResult<Prisma.$WaterBodyPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one WaterBody that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {WaterBodyFindUniqueOrThrowArgs} args - Arguments to find a WaterBody
     * @example
     * // Get one WaterBody
     * const waterBody = await prisma.waterBody.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends WaterBodyFindUniqueOrThrowArgs>(args: SelectSubset<T, WaterBodyFindUniqueOrThrowArgs<ExtArgs>>): Prisma__WaterBodyClient<$Result.GetResult<Prisma.$WaterBodyPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first WaterBody that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WaterBodyFindFirstArgs} args - Arguments to find a WaterBody
     * @example
     * // Get one WaterBody
     * const waterBody = await prisma.waterBody.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends WaterBodyFindFirstArgs>(args?: SelectSubset<T, WaterBodyFindFirstArgs<ExtArgs>>): Prisma__WaterBodyClient<$Result.GetResult<Prisma.$WaterBodyPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first WaterBody that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WaterBodyFindFirstOrThrowArgs} args - Arguments to find a WaterBody
     * @example
     * // Get one WaterBody
     * const waterBody = await prisma.waterBody.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends WaterBodyFindFirstOrThrowArgs>(args?: SelectSubset<T, WaterBodyFindFirstOrThrowArgs<ExtArgs>>): Prisma__WaterBodyClient<$Result.GetResult<Prisma.$WaterBodyPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more WaterBodies that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WaterBodyFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all WaterBodies
     * const waterBodies = await prisma.waterBody.findMany()
     * 
     * // Get first 10 WaterBodies
     * const waterBodies = await prisma.waterBody.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const waterBodyWithIdOnly = await prisma.waterBody.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends WaterBodyFindManyArgs>(args?: SelectSubset<T, WaterBodyFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WaterBodyPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a WaterBody.
     * @param {WaterBodyCreateArgs} args - Arguments to create a WaterBody.
     * @example
     * // Create one WaterBody
     * const WaterBody = await prisma.waterBody.create({
     *   data: {
     *     // ... data to create a WaterBody
     *   }
     * })
     * 
     */
    create<T extends WaterBodyCreateArgs>(args: SelectSubset<T, WaterBodyCreateArgs<ExtArgs>>): Prisma__WaterBodyClient<$Result.GetResult<Prisma.$WaterBodyPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many WaterBodies.
     * @param {WaterBodyCreateManyArgs} args - Arguments to create many WaterBodies.
     * @example
     * // Create many WaterBodies
     * const waterBody = await prisma.waterBody.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends WaterBodyCreateManyArgs>(args?: SelectSubset<T, WaterBodyCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many WaterBodies and returns the data saved in the database.
     * @param {WaterBodyCreateManyAndReturnArgs} args - Arguments to create many WaterBodies.
     * @example
     * // Create many WaterBodies
     * const waterBody = await prisma.waterBody.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many WaterBodies and only return the `id`
     * const waterBodyWithIdOnly = await prisma.waterBody.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends WaterBodyCreateManyAndReturnArgs>(args?: SelectSubset<T, WaterBodyCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WaterBodyPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a WaterBody.
     * @param {WaterBodyDeleteArgs} args - Arguments to delete one WaterBody.
     * @example
     * // Delete one WaterBody
     * const WaterBody = await prisma.waterBody.delete({
     *   where: {
     *     // ... filter to delete one WaterBody
     *   }
     * })
     * 
     */
    delete<T extends WaterBodyDeleteArgs>(args: SelectSubset<T, WaterBodyDeleteArgs<ExtArgs>>): Prisma__WaterBodyClient<$Result.GetResult<Prisma.$WaterBodyPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one WaterBody.
     * @param {WaterBodyUpdateArgs} args - Arguments to update one WaterBody.
     * @example
     * // Update one WaterBody
     * const waterBody = await prisma.waterBody.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends WaterBodyUpdateArgs>(args: SelectSubset<T, WaterBodyUpdateArgs<ExtArgs>>): Prisma__WaterBodyClient<$Result.GetResult<Prisma.$WaterBodyPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more WaterBodies.
     * @param {WaterBodyDeleteManyArgs} args - Arguments to filter WaterBodies to delete.
     * @example
     * // Delete a few WaterBodies
     * const { count } = await prisma.waterBody.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends WaterBodyDeleteManyArgs>(args?: SelectSubset<T, WaterBodyDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more WaterBodies.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WaterBodyUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many WaterBodies
     * const waterBody = await prisma.waterBody.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends WaterBodyUpdateManyArgs>(args: SelectSubset<T, WaterBodyUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more WaterBodies and returns the data updated in the database.
     * @param {WaterBodyUpdateManyAndReturnArgs} args - Arguments to update many WaterBodies.
     * @example
     * // Update many WaterBodies
     * const waterBody = await prisma.waterBody.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more WaterBodies and only return the `id`
     * const waterBodyWithIdOnly = await prisma.waterBody.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends WaterBodyUpdateManyAndReturnArgs>(args: SelectSubset<T, WaterBodyUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WaterBodyPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one WaterBody.
     * @param {WaterBodyUpsertArgs} args - Arguments to update or create a WaterBody.
     * @example
     * // Update or create a WaterBody
     * const waterBody = await prisma.waterBody.upsert({
     *   create: {
     *     // ... data to create a WaterBody
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the WaterBody we want to update
     *   }
     * })
     */
    upsert<T extends WaterBodyUpsertArgs>(args: SelectSubset<T, WaterBodyUpsertArgs<ExtArgs>>): Prisma__WaterBodyClient<$Result.GetResult<Prisma.$WaterBodyPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of WaterBodies.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WaterBodyCountArgs} args - Arguments to filter WaterBodies to count.
     * @example
     * // Count the number of WaterBodies
     * const count = await prisma.waterBody.count({
     *   where: {
     *     // ... the filter for the WaterBodies we want to count
     *   }
     * })
    **/
    count<T extends WaterBodyCountArgs>(
      args?: Subset<T, WaterBodyCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], WaterBodyCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a WaterBody.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WaterBodyAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends WaterBodyAggregateArgs>(args: Subset<T, WaterBodyAggregateArgs>): Prisma.PrismaPromise<GetWaterBodyAggregateType<T>>

    /**
     * Group by WaterBody.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WaterBodyGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends WaterBodyGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: WaterBodyGroupByArgs['orderBy'] }
        : { orderBy?: WaterBodyGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, WaterBodyGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetWaterBodyGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the WaterBody model
   */
  readonly fields: WaterBodyFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for WaterBody.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__WaterBodyClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    passport<T extends WaterBody$passportArgs<ExtArgs> = {}>(args?: Subset<T, WaterBody$passportArgs<ExtArgs>>): Prisma__WaterBodyPassportClient<$Result.GetResult<Prisma.$WaterBodyPassportPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    measurements<T extends WaterBody$measurementsArgs<ExtArgs> = {}>(args?: Subset<T, WaterBody$measurementsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MeasurementPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the WaterBody model
   */
  interface WaterBodyFieldRefs {
    readonly id: FieldRef<"WaterBody", 'Int'>
    readonly name: FieldRef<"WaterBody", 'String'>
    readonly type: FieldRef<"WaterBody", 'WaterBodyType'>
    readonly latitude: FieldRef<"WaterBody", 'Float'>
    readonly longitude: FieldRef<"WaterBody", 'Float'>
    readonly area: FieldRef<"WaterBody", 'Float'>
    readonly depth: FieldRef<"WaterBody", 'Float'>
    readonly district: FieldRef<"WaterBody", 'String'>
    readonly locationDesc: FieldRef<"WaterBody", 'String'>
    readonly region: FieldRef<"WaterBody", 'String'>
    readonly description: FieldRef<"WaterBody", 'String'>
    readonly imageUrl: FieldRef<"WaterBody", 'String'>
    readonly createdAt: FieldRef<"WaterBody", 'DateTime'>
    readonly updatedAt: FieldRef<"WaterBody", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * WaterBody findUnique
   */
  export type WaterBodyFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WaterBody
     */
    select?: WaterBodySelect<ExtArgs> | null
    /**
     * Omit specific fields from the WaterBody
     */
    omit?: WaterBodyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WaterBodyInclude<ExtArgs> | null
    /**
     * Filter, which WaterBody to fetch.
     */
    where: WaterBodyWhereUniqueInput
  }

  /**
   * WaterBody findUniqueOrThrow
   */
  export type WaterBodyFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WaterBody
     */
    select?: WaterBodySelect<ExtArgs> | null
    /**
     * Omit specific fields from the WaterBody
     */
    omit?: WaterBodyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WaterBodyInclude<ExtArgs> | null
    /**
     * Filter, which WaterBody to fetch.
     */
    where: WaterBodyWhereUniqueInput
  }

  /**
   * WaterBody findFirst
   */
  export type WaterBodyFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WaterBody
     */
    select?: WaterBodySelect<ExtArgs> | null
    /**
     * Omit specific fields from the WaterBody
     */
    omit?: WaterBodyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WaterBodyInclude<ExtArgs> | null
    /**
     * Filter, which WaterBody to fetch.
     */
    where?: WaterBodyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WaterBodies to fetch.
     */
    orderBy?: WaterBodyOrderByWithRelationInput | WaterBodyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WaterBodies.
     */
    cursor?: WaterBodyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WaterBodies from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WaterBodies.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WaterBodies.
     */
    distinct?: WaterBodyScalarFieldEnum | WaterBodyScalarFieldEnum[]
  }

  /**
   * WaterBody findFirstOrThrow
   */
  export type WaterBodyFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WaterBody
     */
    select?: WaterBodySelect<ExtArgs> | null
    /**
     * Omit specific fields from the WaterBody
     */
    omit?: WaterBodyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WaterBodyInclude<ExtArgs> | null
    /**
     * Filter, which WaterBody to fetch.
     */
    where?: WaterBodyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WaterBodies to fetch.
     */
    orderBy?: WaterBodyOrderByWithRelationInput | WaterBodyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WaterBodies.
     */
    cursor?: WaterBodyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WaterBodies from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WaterBodies.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WaterBodies.
     */
    distinct?: WaterBodyScalarFieldEnum | WaterBodyScalarFieldEnum[]
  }

  /**
   * WaterBody findMany
   */
  export type WaterBodyFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WaterBody
     */
    select?: WaterBodySelect<ExtArgs> | null
    /**
     * Omit specific fields from the WaterBody
     */
    omit?: WaterBodyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WaterBodyInclude<ExtArgs> | null
    /**
     * Filter, which WaterBodies to fetch.
     */
    where?: WaterBodyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WaterBodies to fetch.
     */
    orderBy?: WaterBodyOrderByWithRelationInput | WaterBodyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing WaterBodies.
     */
    cursor?: WaterBodyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WaterBodies from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WaterBodies.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WaterBodies.
     */
    distinct?: WaterBodyScalarFieldEnum | WaterBodyScalarFieldEnum[]
  }

  /**
   * WaterBody create
   */
  export type WaterBodyCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WaterBody
     */
    select?: WaterBodySelect<ExtArgs> | null
    /**
     * Omit specific fields from the WaterBody
     */
    omit?: WaterBodyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WaterBodyInclude<ExtArgs> | null
    /**
     * The data needed to create a WaterBody.
     */
    data: XOR<WaterBodyCreateInput, WaterBodyUncheckedCreateInput>
  }

  /**
   * WaterBody createMany
   */
  export type WaterBodyCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many WaterBodies.
     */
    data: WaterBodyCreateManyInput | WaterBodyCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * WaterBody createManyAndReturn
   */
  export type WaterBodyCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WaterBody
     */
    select?: WaterBodySelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the WaterBody
     */
    omit?: WaterBodyOmit<ExtArgs> | null
    /**
     * The data used to create many WaterBodies.
     */
    data: WaterBodyCreateManyInput | WaterBodyCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * WaterBody update
   */
  export type WaterBodyUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WaterBody
     */
    select?: WaterBodySelect<ExtArgs> | null
    /**
     * Omit specific fields from the WaterBody
     */
    omit?: WaterBodyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WaterBodyInclude<ExtArgs> | null
    /**
     * The data needed to update a WaterBody.
     */
    data: XOR<WaterBodyUpdateInput, WaterBodyUncheckedUpdateInput>
    /**
     * Choose, which WaterBody to update.
     */
    where: WaterBodyWhereUniqueInput
  }

  /**
   * WaterBody updateMany
   */
  export type WaterBodyUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update WaterBodies.
     */
    data: XOR<WaterBodyUpdateManyMutationInput, WaterBodyUncheckedUpdateManyInput>
    /**
     * Filter which WaterBodies to update
     */
    where?: WaterBodyWhereInput
    /**
     * Limit how many WaterBodies to update.
     */
    limit?: number
  }

  /**
   * WaterBody updateManyAndReturn
   */
  export type WaterBodyUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WaterBody
     */
    select?: WaterBodySelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the WaterBody
     */
    omit?: WaterBodyOmit<ExtArgs> | null
    /**
     * The data used to update WaterBodies.
     */
    data: XOR<WaterBodyUpdateManyMutationInput, WaterBodyUncheckedUpdateManyInput>
    /**
     * Filter which WaterBodies to update
     */
    where?: WaterBodyWhereInput
    /**
     * Limit how many WaterBodies to update.
     */
    limit?: number
  }

  /**
   * WaterBody upsert
   */
  export type WaterBodyUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WaterBody
     */
    select?: WaterBodySelect<ExtArgs> | null
    /**
     * Omit specific fields from the WaterBody
     */
    omit?: WaterBodyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WaterBodyInclude<ExtArgs> | null
    /**
     * The filter to search for the WaterBody to update in case it exists.
     */
    where: WaterBodyWhereUniqueInput
    /**
     * In case the WaterBody found by the `where` argument doesn't exist, create a new WaterBody with this data.
     */
    create: XOR<WaterBodyCreateInput, WaterBodyUncheckedCreateInput>
    /**
     * In case the WaterBody was found with the provided `where` argument, update it with this data.
     */
    update: XOR<WaterBodyUpdateInput, WaterBodyUncheckedUpdateInput>
  }

  /**
   * WaterBody delete
   */
  export type WaterBodyDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WaterBody
     */
    select?: WaterBodySelect<ExtArgs> | null
    /**
     * Omit specific fields from the WaterBody
     */
    omit?: WaterBodyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WaterBodyInclude<ExtArgs> | null
    /**
     * Filter which WaterBody to delete.
     */
    where: WaterBodyWhereUniqueInput
  }

  /**
   * WaterBody deleteMany
   */
  export type WaterBodyDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WaterBodies to delete
     */
    where?: WaterBodyWhereInput
    /**
     * Limit how many WaterBodies to delete.
     */
    limit?: number
  }

  /**
   * WaterBody.passport
   */
  export type WaterBody$passportArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WaterBodyPassport
     */
    select?: WaterBodyPassportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WaterBodyPassport
     */
    omit?: WaterBodyPassportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WaterBodyPassportInclude<ExtArgs> | null
    where?: WaterBodyPassportWhereInput
  }

  /**
   * WaterBody.measurements
   */
  export type WaterBody$measurementsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Measurement
     */
    select?: MeasurementSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Measurement
     */
    omit?: MeasurementOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MeasurementInclude<ExtArgs> | null
    where?: MeasurementWhereInput
    orderBy?: MeasurementOrderByWithRelationInput | MeasurementOrderByWithRelationInput[]
    cursor?: MeasurementWhereUniqueInput
    take?: number
    skip?: number
    distinct?: MeasurementScalarFieldEnum | MeasurementScalarFieldEnum[]
  }

  /**
   * WaterBody without action
   */
  export type WaterBodyDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WaterBody
     */
    select?: WaterBodySelect<ExtArgs> | null
    /**
     * Omit specific fields from the WaterBody
     */
    omit?: WaterBodyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WaterBodyInclude<ExtArgs> | null
  }


  /**
   * Model WaterBodyPassport
   */

  export type AggregateWaterBodyPassport = {
    _count: WaterBodyPassportCountAggregateOutputType | null
    _avg: WaterBodyPassportAvgAggregateOutputType | null
    _sum: WaterBodyPassportSumAggregateOutputType | null
    _min: WaterBodyPassportMinAggregateOutputType | null
    _max: WaterBodyPassportMaxAggregateOutputType | null
  }

  export type WaterBodyPassportAvgAggregateOutputType = {
    id: number | null
    waterBodyId: number | null
    areaHa: number | null
    overgrowthArea: number | null
    catchmentArea: number | null
    volume: number | null
    shorelineLength: number | null
    altitude: number | null
  }

  export type WaterBodyPassportSumAggregateOutputType = {
    id: number | null
    waterBodyId: number | null
    areaHa: number | null
    overgrowthArea: number | null
    catchmentArea: number | null
    volume: number | null
    shorelineLength: number | null
    altitude: number | null
  }

  export type WaterBodyPassportMinAggregateOutputType = {
    id: number | null
    waterBodyId: number | null
    areaHa: number | null
    overgrowthArea: number | null
    catchmentArea: number | null
    volume: number | null
    shorelineLength: number | null
    altitude: number | null
    iceOnDate: Date | null
    iceOffDate: Date | null
    mainInflow: string | null
    mainOutflow: string | null
    notes: string | null
  }

  export type WaterBodyPassportMaxAggregateOutputType = {
    id: number | null
    waterBodyId: number | null
    areaHa: number | null
    overgrowthArea: number | null
    catchmentArea: number | null
    volume: number | null
    shorelineLength: number | null
    altitude: number | null
    iceOnDate: Date | null
    iceOffDate: Date | null
    mainInflow: string | null
    mainOutflow: string | null
    notes: string | null
  }

  export type WaterBodyPassportCountAggregateOutputType = {
    id: number
    waterBodyId: number
    areaHa: number
    overgrowthArea: number
    catchmentArea: number
    volume: number
    shorelineLength: number
    altitude: number
    iceOnDate: number
    iceOffDate: number
    mainInflow: number
    mainOutflow: number
    notes: number
    _all: number
  }


  export type WaterBodyPassportAvgAggregateInputType = {
    id?: true
    waterBodyId?: true
    areaHa?: true
    overgrowthArea?: true
    catchmentArea?: true
    volume?: true
    shorelineLength?: true
    altitude?: true
  }

  export type WaterBodyPassportSumAggregateInputType = {
    id?: true
    waterBodyId?: true
    areaHa?: true
    overgrowthArea?: true
    catchmentArea?: true
    volume?: true
    shorelineLength?: true
    altitude?: true
  }

  export type WaterBodyPassportMinAggregateInputType = {
    id?: true
    waterBodyId?: true
    areaHa?: true
    overgrowthArea?: true
    catchmentArea?: true
    volume?: true
    shorelineLength?: true
    altitude?: true
    iceOnDate?: true
    iceOffDate?: true
    mainInflow?: true
    mainOutflow?: true
    notes?: true
  }

  export type WaterBodyPassportMaxAggregateInputType = {
    id?: true
    waterBodyId?: true
    areaHa?: true
    overgrowthArea?: true
    catchmentArea?: true
    volume?: true
    shorelineLength?: true
    altitude?: true
    iceOnDate?: true
    iceOffDate?: true
    mainInflow?: true
    mainOutflow?: true
    notes?: true
  }

  export type WaterBodyPassportCountAggregateInputType = {
    id?: true
    waterBodyId?: true
    areaHa?: true
    overgrowthArea?: true
    catchmentArea?: true
    volume?: true
    shorelineLength?: true
    altitude?: true
    iceOnDate?: true
    iceOffDate?: true
    mainInflow?: true
    mainOutflow?: true
    notes?: true
    _all?: true
  }

  export type WaterBodyPassportAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WaterBodyPassport to aggregate.
     */
    where?: WaterBodyPassportWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WaterBodyPassports to fetch.
     */
    orderBy?: WaterBodyPassportOrderByWithRelationInput | WaterBodyPassportOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: WaterBodyPassportWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WaterBodyPassports from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WaterBodyPassports.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned WaterBodyPassports
    **/
    _count?: true | WaterBodyPassportCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: WaterBodyPassportAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: WaterBodyPassportSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: WaterBodyPassportMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: WaterBodyPassportMaxAggregateInputType
  }

  export type GetWaterBodyPassportAggregateType<T extends WaterBodyPassportAggregateArgs> = {
        [P in keyof T & keyof AggregateWaterBodyPassport]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateWaterBodyPassport[P]>
      : GetScalarType<T[P], AggregateWaterBodyPassport[P]>
  }




  export type WaterBodyPassportGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: WaterBodyPassportWhereInput
    orderBy?: WaterBodyPassportOrderByWithAggregationInput | WaterBodyPassportOrderByWithAggregationInput[]
    by: WaterBodyPassportScalarFieldEnum[] | WaterBodyPassportScalarFieldEnum
    having?: WaterBodyPassportScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: WaterBodyPassportCountAggregateInputType | true
    _avg?: WaterBodyPassportAvgAggregateInputType
    _sum?: WaterBodyPassportSumAggregateInputType
    _min?: WaterBodyPassportMinAggregateInputType
    _max?: WaterBodyPassportMaxAggregateInputType
  }

  export type WaterBodyPassportGroupByOutputType = {
    id: number
    waterBodyId: number
    areaHa: number | null
    overgrowthArea: number | null
    catchmentArea: number | null
    volume: number | null
    shorelineLength: number | null
    altitude: number | null
    iceOnDate: Date | null
    iceOffDate: Date | null
    mainInflow: string | null
    mainOutflow: string | null
    notes: string | null
    _count: WaterBodyPassportCountAggregateOutputType | null
    _avg: WaterBodyPassportAvgAggregateOutputType | null
    _sum: WaterBodyPassportSumAggregateOutputType | null
    _min: WaterBodyPassportMinAggregateOutputType | null
    _max: WaterBodyPassportMaxAggregateOutputType | null
  }

  type GetWaterBodyPassportGroupByPayload<T extends WaterBodyPassportGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<WaterBodyPassportGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof WaterBodyPassportGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], WaterBodyPassportGroupByOutputType[P]>
            : GetScalarType<T[P], WaterBodyPassportGroupByOutputType[P]>
        }
      >
    >


  export type WaterBodyPassportSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    waterBodyId?: boolean
    areaHa?: boolean
    overgrowthArea?: boolean
    catchmentArea?: boolean
    volume?: boolean
    shorelineLength?: boolean
    altitude?: boolean
    iceOnDate?: boolean
    iceOffDate?: boolean
    mainInflow?: boolean
    mainOutflow?: boolean
    notes?: boolean
    waterBody?: boolean | WaterBodyDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["waterBodyPassport"]>

  export type WaterBodyPassportSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    waterBodyId?: boolean
    areaHa?: boolean
    overgrowthArea?: boolean
    catchmentArea?: boolean
    volume?: boolean
    shorelineLength?: boolean
    altitude?: boolean
    iceOnDate?: boolean
    iceOffDate?: boolean
    mainInflow?: boolean
    mainOutflow?: boolean
    notes?: boolean
    waterBody?: boolean | WaterBodyDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["waterBodyPassport"]>

  export type WaterBodyPassportSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    waterBodyId?: boolean
    areaHa?: boolean
    overgrowthArea?: boolean
    catchmentArea?: boolean
    volume?: boolean
    shorelineLength?: boolean
    altitude?: boolean
    iceOnDate?: boolean
    iceOffDate?: boolean
    mainInflow?: boolean
    mainOutflow?: boolean
    notes?: boolean
    waterBody?: boolean | WaterBodyDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["waterBodyPassport"]>

  export type WaterBodyPassportSelectScalar = {
    id?: boolean
    waterBodyId?: boolean
    areaHa?: boolean
    overgrowthArea?: boolean
    catchmentArea?: boolean
    volume?: boolean
    shorelineLength?: boolean
    altitude?: boolean
    iceOnDate?: boolean
    iceOffDate?: boolean
    mainInflow?: boolean
    mainOutflow?: boolean
    notes?: boolean
  }

  export type WaterBodyPassportOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "waterBodyId" | "areaHa" | "overgrowthArea" | "catchmentArea" | "volume" | "shorelineLength" | "altitude" | "iceOnDate" | "iceOffDate" | "mainInflow" | "mainOutflow" | "notes", ExtArgs["result"]["waterBodyPassport"]>
  export type WaterBodyPassportInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    waterBody?: boolean | WaterBodyDefaultArgs<ExtArgs>
  }
  export type WaterBodyPassportIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    waterBody?: boolean | WaterBodyDefaultArgs<ExtArgs>
  }
  export type WaterBodyPassportIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    waterBody?: boolean | WaterBodyDefaultArgs<ExtArgs>
  }

  export type $WaterBodyPassportPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "WaterBodyPassport"
    objects: {
      waterBody: Prisma.$WaterBodyPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      waterBodyId: number
      areaHa: number | null
      overgrowthArea: number | null
      catchmentArea: number | null
      volume: number | null
      shorelineLength: number | null
      altitude: number | null
      iceOnDate: Date | null
      iceOffDate: Date | null
      mainInflow: string | null
      mainOutflow: string | null
      notes: string | null
    }, ExtArgs["result"]["waterBodyPassport"]>
    composites: {}
  }

  type WaterBodyPassportGetPayload<S extends boolean | null | undefined | WaterBodyPassportDefaultArgs> = $Result.GetResult<Prisma.$WaterBodyPassportPayload, S>

  type WaterBodyPassportCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<WaterBodyPassportFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: WaterBodyPassportCountAggregateInputType | true
    }

  export interface WaterBodyPassportDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['WaterBodyPassport'], meta: { name: 'WaterBodyPassport' } }
    /**
     * Find zero or one WaterBodyPassport that matches the filter.
     * @param {WaterBodyPassportFindUniqueArgs} args - Arguments to find a WaterBodyPassport
     * @example
     * // Get one WaterBodyPassport
     * const waterBodyPassport = await prisma.waterBodyPassport.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends WaterBodyPassportFindUniqueArgs>(args: SelectSubset<T, WaterBodyPassportFindUniqueArgs<ExtArgs>>): Prisma__WaterBodyPassportClient<$Result.GetResult<Prisma.$WaterBodyPassportPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one WaterBodyPassport that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {WaterBodyPassportFindUniqueOrThrowArgs} args - Arguments to find a WaterBodyPassport
     * @example
     * // Get one WaterBodyPassport
     * const waterBodyPassport = await prisma.waterBodyPassport.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends WaterBodyPassportFindUniqueOrThrowArgs>(args: SelectSubset<T, WaterBodyPassportFindUniqueOrThrowArgs<ExtArgs>>): Prisma__WaterBodyPassportClient<$Result.GetResult<Prisma.$WaterBodyPassportPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first WaterBodyPassport that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WaterBodyPassportFindFirstArgs} args - Arguments to find a WaterBodyPassport
     * @example
     * // Get one WaterBodyPassport
     * const waterBodyPassport = await prisma.waterBodyPassport.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends WaterBodyPassportFindFirstArgs>(args?: SelectSubset<T, WaterBodyPassportFindFirstArgs<ExtArgs>>): Prisma__WaterBodyPassportClient<$Result.GetResult<Prisma.$WaterBodyPassportPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first WaterBodyPassport that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WaterBodyPassportFindFirstOrThrowArgs} args - Arguments to find a WaterBodyPassport
     * @example
     * // Get one WaterBodyPassport
     * const waterBodyPassport = await prisma.waterBodyPassport.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends WaterBodyPassportFindFirstOrThrowArgs>(args?: SelectSubset<T, WaterBodyPassportFindFirstOrThrowArgs<ExtArgs>>): Prisma__WaterBodyPassportClient<$Result.GetResult<Prisma.$WaterBodyPassportPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more WaterBodyPassports that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WaterBodyPassportFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all WaterBodyPassports
     * const waterBodyPassports = await prisma.waterBodyPassport.findMany()
     * 
     * // Get first 10 WaterBodyPassports
     * const waterBodyPassports = await prisma.waterBodyPassport.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const waterBodyPassportWithIdOnly = await prisma.waterBodyPassport.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends WaterBodyPassportFindManyArgs>(args?: SelectSubset<T, WaterBodyPassportFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WaterBodyPassportPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a WaterBodyPassport.
     * @param {WaterBodyPassportCreateArgs} args - Arguments to create a WaterBodyPassport.
     * @example
     * // Create one WaterBodyPassport
     * const WaterBodyPassport = await prisma.waterBodyPassport.create({
     *   data: {
     *     // ... data to create a WaterBodyPassport
     *   }
     * })
     * 
     */
    create<T extends WaterBodyPassportCreateArgs>(args: SelectSubset<T, WaterBodyPassportCreateArgs<ExtArgs>>): Prisma__WaterBodyPassportClient<$Result.GetResult<Prisma.$WaterBodyPassportPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many WaterBodyPassports.
     * @param {WaterBodyPassportCreateManyArgs} args - Arguments to create many WaterBodyPassports.
     * @example
     * // Create many WaterBodyPassports
     * const waterBodyPassport = await prisma.waterBodyPassport.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends WaterBodyPassportCreateManyArgs>(args?: SelectSubset<T, WaterBodyPassportCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many WaterBodyPassports and returns the data saved in the database.
     * @param {WaterBodyPassportCreateManyAndReturnArgs} args - Arguments to create many WaterBodyPassports.
     * @example
     * // Create many WaterBodyPassports
     * const waterBodyPassport = await prisma.waterBodyPassport.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many WaterBodyPassports and only return the `id`
     * const waterBodyPassportWithIdOnly = await prisma.waterBodyPassport.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends WaterBodyPassportCreateManyAndReturnArgs>(args?: SelectSubset<T, WaterBodyPassportCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WaterBodyPassportPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a WaterBodyPassport.
     * @param {WaterBodyPassportDeleteArgs} args - Arguments to delete one WaterBodyPassport.
     * @example
     * // Delete one WaterBodyPassport
     * const WaterBodyPassport = await prisma.waterBodyPassport.delete({
     *   where: {
     *     // ... filter to delete one WaterBodyPassport
     *   }
     * })
     * 
     */
    delete<T extends WaterBodyPassportDeleteArgs>(args: SelectSubset<T, WaterBodyPassportDeleteArgs<ExtArgs>>): Prisma__WaterBodyPassportClient<$Result.GetResult<Prisma.$WaterBodyPassportPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one WaterBodyPassport.
     * @param {WaterBodyPassportUpdateArgs} args - Arguments to update one WaterBodyPassport.
     * @example
     * // Update one WaterBodyPassport
     * const waterBodyPassport = await prisma.waterBodyPassport.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends WaterBodyPassportUpdateArgs>(args: SelectSubset<T, WaterBodyPassportUpdateArgs<ExtArgs>>): Prisma__WaterBodyPassportClient<$Result.GetResult<Prisma.$WaterBodyPassportPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more WaterBodyPassports.
     * @param {WaterBodyPassportDeleteManyArgs} args - Arguments to filter WaterBodyPassports to delete.
     * @example
     * // Delete a few WaterBodyPassports
     * const { count } = await prisma.waterBodyPassport.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends WaterBodyPassportDeleteManyArgs>(args?: SelectSubset<T, WaterBodyPassportDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more WaterBodyPassports.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WaterBodyPassportUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many WaterBodyPassports
     * const waterBodyPassport = await prisma.waterBodyPassport.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends WaterBodyPassportUpdateManyArgs>(args: SelectSubset<T, WaterBodyPassportUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more WaterBodyPassports and returns the data updated in the database.
     * @param {WaterBodyPassportUpdateManyAndReturnArgs} args - Arguments to update many WaterBodyPassports.
     * @example
     * // Update many WaterBodyPassports
     * const waterBodyPassport = await prisma.waterBodyPassport.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more WaterBodyPassports and only return the `id`
     * const waterBodyPassportWithIdOnly = await prisma.waterBodyPassport.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends WaterBodyPassportUpdateManyAndReturnArgs>(args: SelectSubset<T, WaterBodyPassportUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$WaterBodyPassportPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one WaterBodyPassport.
     * @param {WaterBodyPassportUpsertArgs} args - Arguments to update or create a WaterBodyPassport.
     * @example
     * // Update or create a WaterBodyPassport
     * const waterBodyPassport = await prisma.waterBodyPassport.upsert({
     *   create: {
     *     // ... data to create a WaterBodyPassport
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the WaterBodyPassport we want to update
     *   }
     * })
     */
    upsert<T extends WaterBodyPassportUpsertArgs>(args: SelectSubset<T, WaterBodyPassportUpsertArgs<ExtArgs>>): Prisma__WaterBodyPassportClient<$Result.GetResult<Prisma.$WaterBodyPassportPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of WaterBodyPassports.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WaterBodyPassportCountArgs} args - Arguments to filter WaterBodyPassports to count.
     * @example
     * // Count the number of WaterBodyPassports
     * const count = await prisma.waterBodyPassport.count({
     *   where: {
     *     // ... the filter for the WaterBodyPassports we want to count
     *   }
     * })
    **/
    count<T extends WaterBodyPassportCountArgs>(
      args?: Subset<T, WaterBodyPassportCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], WaterBodyPassportCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a WaterBodyPassport.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WaterBodyPassportAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends WaterBodyPassportAggregateArgs>(args: Subset<T, WaterBodyPassportAggregateArgs>): Prisma.PrismaPromise<GetWaterBodyPassportAggregateType<T>>

    /**
     * Group by WaterBodyPassport.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {WaterBodyPassportGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends WaterBodyPassportGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: WaterBodyPassportGroupByArgs['orderBy'] }
        : { orderBy?: WaterBodyPassportGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, WaterBodyPassportGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetWaterBodyPassportGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the WaterBodyPassport model
   */
  readonly fields: WaterBodyPassportFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for WaterBodyPassport.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__WaterBodyPassportClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    waterBody<T extends WaterBodyDefaultArgs<ExtArgs> = {}>(args?: Subset<T, WaterBodyDefaultArgs<ExtArgs>>): Prisma__WaterBodyClient<$Result.GetResult<Prisma.$WaterBodyPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the WaterBodyPassport model
   */
  interface WaterBodyPassportFieldRefs {
    readonly id: FieldRef<"WaterBodyPassport", 'Int'>
    readonly waterBodyId: FieldRef<"WaterBodyPassport", 'Int'>
    readonly areaHa: FieldRef<"WaterBodyPassport", 'Float'>
    readonly overgrowthArea: FieldRef<"WaterBodyPassport", 'Float'>
    readonly catchmentArea: FieldRef<"WaterBodyPassport", 'Float'>
    readonly volume: FieldRef<"WaterBodyPassport", 'Float'>
    readonly shorelineLength: FieldRef<"WaterBodyPassport", 'Float'>
    readonly altitude: FieldRef<"WaterBodyPassport", 'Float'>
    readonly iceOnDate: FieldRef<"WaterBodyPassport", 'DateTime'>
    readonly iceOffDate: FieldRef<"WaterBodyPassport", 'DateTime'>
    readonly mainInflow: FieldRef<"WaterBodyPassport", 'String'>
    readonly mainOutflow: FieldRef<"WaterBodyPassport", 'String'>
    readonly notes: FieldRef<"WaterBodyPassport", 'String'>
  }
    

  // Custom InputTypes
  /**
   * WaterBodyPassport findUnique
   */
  export type WaterBodyPassportFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WaterBodyPassport
     */
    select?: WaterBodyPassportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WaterBodyPassport
     */
    omit?: WaterBodyPassportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WaterBodyPassportInclude<ExtArgs> | null
    /**
     * Filter, which WaterBodyPassport to fetch.
     */
    where: WaterBodyPassportWhereUniqueInput
  }

  /**
   * WaterBodyPassport findUniqueOrThrow
   */
  export type WaterBodyPassportFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WaterBodyPassport
     */
    select?: WaterBodyPassportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WaterBodyPassport
     */
    omit?: WaterBodyPassportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WaterBodyPassportInclude<ExtArgs> | null
    /**
     * Filter, which WaterBodyPassport to fetch.
     */
    where: WaterBodyPassportWhereUniqueInput
  }

  /**
   * WaterBodyPassport findFirst
   */
  export type WaterBodyPassportFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WaterBodyPassport
     */
    select?: WaterBodyPassportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WaterBodyPassport
     */
    omit?: WaterBodyPassportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WaterBodyPassportInclude<ExtArgs> | null
    /**
     * Filter, which WaterBodyPassport to fetch.
     */
    where?: WaterBodyPassportWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WaterBodyPassports to fetch.
     */
    orderBy?: WaterBodyPassportOrderByWithRelationInput | WaterBodyPassportOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WaterBodyPassports.
     */
    cursor?: WaterBodyPassportWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WaterBodyPassports from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WaterBodyPassports.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WaterBodyPassports.
     */
    distinct?: WaterBodyPassportScalarFieldEnum | WaterBodyPassportScalarFieldEnum[]
  }

  /**
   * WaterBodyPassport findFirstOrThrow
   */
  export type WaterBodyPassportFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WaterBodyPassport
     */
    select?: WaterBodyPassportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WaterBodyPassport
     */
    omit?: WaterBodyPassportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WaterBodyPassportInclude<ExtArgs> | null
    /**
     * Filter, which WaterBodyPassport to fetch.
     */
    where?: WaterBodyPassportWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WaterBodyPassports to fetch.
     */
    orderBy?: WaterBodyPassportOrderByWithRelationInput | WaterBodyPassportOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for WaterBodyPassports.
     */
    cursor?: WaterBodyPassportWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WaterBodyPassports from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WaterBodyPassports.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WaterBodyPassports.
     */
    distinct?: WaterBodyPassportScalarFieldEnum | WaterBodyPassportScalarFieldEnum[]
  }

  /**
   * WaterBodyPassport findMany
   */
  export type WaterBodyPassportFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WaterBodyPassport
     */
    select?: WaterBodyPassportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WaterBodyPassport
     */
    omit?: WaterBodyPassportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WaterBodyPassportInclude<ExtArgs> | null
    /**
     * Filter, which WaterBodyPassports to fetch.
     */
    where?: WaterBodyPassportWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of WaterBodyPassports to fetch.
     */
    orderBy?: WaterBodyPassportOrderByWithRelationInput | WaterBodyPassportOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing WaterBodyPassports.
     */
    cursor?: WaterBodyPassportWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` WaterBodyPassports from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` WaterBodyPassports.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of WaterBodyPassports.
     */
    distinct?: WaterBodyPassportScalarFieldEnum | WaterBodyPassportScalarFieldEnum[]
  }

  /**
   * WaterBodyPassport create
   */
  export type WaterBodyPassportCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WaterBodyPassport
     */
    select?: WaterBodyPassportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WaterBodyPassport
     */
    omit?: WaterBodyPassportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WaterBodyPassportInclude<ExtArgs> | null
    /**
     * The data needed to create a WaterBodyPassport.
     */
    data: XOR<WaterBodyPassportCreateInput, WaterBodyPassportUncheckedCreateInput>
  }

  /**
   * WaterBodyPassport createMany
   */
  export type WaterBodyPassportCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many WaterBodyPassports.
     */
    data: WaterBodyPassportCreateManyInput | WaterBodyPassportCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * WaterBodyPassport createManyAndReturn
   */
  export type WaterBodyPassportCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WaterBodyPassport
     */
    select?: WaterBodyPassportSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the WaterBodyPassport
     */
    omit?: WaterBodyPassportOmit<ExtArgs> | null
    /**
     * The data used to create many WaterBodyPassports.
     */
    data: WaterBodyPassportCreateManyInput | WaterBodyPassportCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WaterBodyPassportIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * WaterBodyPassport update
   */
  export type WaterBodyPassportUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WaterBodyPassport
     */
    select?: WaterBodyPassportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WaterBodyPassport
     */
    omit?: WaterBodyPassportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WaterBodyPassportInclude<ExtArgs> | null
    /**
     * The data needed to update a WaterBodyPassport.
     */
    data: XOR<WaterBodyPassportUpdateInput, WaterBodyPassportUncheckedUpdateInput>
    /**
     * Choose, which WaterBodyPassport to update.
     */
    where: WaterBodyPassportWhereUniqueInput
  }

  /**
   * WaterBodyPassport updateMany
   */
  export type WaterBodyPassportUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update WaterBodyPassports.
     */
    data: XOR<WaterBodyPassportUpdateManyMutationInput, WaterBodyPassportUncheckedUpdateManyInput>
    /**
     * Filter which WaterBodyPassports to update
     */
    where?: WaterBodyPassportWhereInput
    /**
     * Limit how many WaterBodyPassports to update.
     */
    limit?: number
  }

  /**
   * WaterBodyPassport updateManyAndReturn
   */
  export type WaterBodyPassportUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WaterBodyPassport
     */
    select?: WaterBodyPassportSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the WaterBodyPassport
     */
    omit?: WaterBodyPassportOmit<ExtArgs> | null
    /**
     * The data used to update WaterBodyPassports.
     */
    data: XOR<WaterBodyPassportUpdateManyMutationInput, WaterBodyPassportUncheckedUpdateManyInput>
    /**
     * Filter which WaterBodyPassports to update
     */
    where?: WaterBodyPassportWhereInput
    /**
     * Limit how many WaterBodyPassports to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WaterBodyPassportIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * WaterBodyPassport upsert
   */
  export type WaterBodyPassportUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WaterBodyPassport
     */
    select?: WaterBodyPassportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WaterBodyPassport
     */
    omit?: WaterBodyPassportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WaterBodyPassportInclude<ExtArgs> | null
    /**
     * The filter to search for the WaterBodyPassport to update in case it exists.
     */
    where: WaterBodyPassportWhereUniqueInput
    /**
     * In case the WaterBodyPassport found by the `where` argument doesn't exist, create a new WaterBodyPassport with this data.
     */
    create: XOR<WaterBodyPassportCreateInput, WaterBodyPassportUncheckedCreateInput>
    /**
     * In case the WaterBodyPassport was found with the provided `where` argument, update it with this data.
     */
    update: XOR<WaterBodyPassportUpdateInput, WaterBodyPassportUncheckedUpdateInput>
  }

  /**
   * WaterBodyPassport delete
   */
  export type WaterBodyPassportDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WaterBodyPassport
     */
    select?: WaterBodyPassportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WaterBodyPassport
     */
    omit?: WaterBodyPassportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WaterBodyPassportInclude<ExtArgs> | null
    /**
     * Filter which WaterBodyPassport to delete.
     */
    where: WaterBodyPassportWhereUniqueInput
  }

  /**
   * WaterBodyPassport deleteMany
   */
  export type WaterBodyPassportDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which WaterBodyPassports to delete
     */
    where?: WaterBodyPassportWhereInput
    /**
     * Limit how many WaterBodyPassports to delete.
     */
    limit?: number
  }

  /**
   * WaterBodyPassport without action
   */
  export type WaterBodyPassportDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the WaterBodyPassport
     */
    select?: WaterBodyPassportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the WaterBodyPassport
     */
    omit?: WaterBodyPassportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: WaterBodyPassportInclude<ExtArgs> | null
  }


  /**
   * Model Measurement
   */

  export type AggregateMeasurement = {
    _count: MeasurementCountAggregateOutputType | null
    _avg: MeasurementAvgAggregateOutputType | null
    _sum: MeasurementSumAggregateOutputType | null
    _min: MeasurementMinAggregateOutputType | null
    _max: MeasurementMaxAggregateOutputType | null
  }

  export type MeasurementAvgAggregateOutputType = {
    id: number | null
    waterBodyId: number | null
    waterLevel: number | null
    waterTemp: number | null
    airTemp: number | null
    transparency: number | null
    pH: number | null
    dissolvedOxygen: number | null
  }

  export type MeasurementSumAggregateOutputType = {
    id: number | null
    waterBodyId: number | null
    waterLevel: number | null
    waterTemp: number | null
    airTemp: number | null
    transparency: number | null
    pH: number | null
    dissolvedOxygen: number | null
  }

  export type MeasurementMinAggregateOutputType = {
    id: number | null
    waterBodyId: number | null
    date: Date | null
    waterLevel: number | null
    waterTemp: number | null
    airTemp: number | null
    transparency: number | null
    pH: number | null
    dissolvedOxygen: number | null
    quality: $Enums.WaterQuality | null
    notes: string | null
  }

  export type MeasurementMaxAggregateOutputType = {
    id: number | null
    waterBodyId: number | null
    date: Date | null
    waterLevel: number | null
    waterTemp: number | null
    airTemp: number | null
    transparency: number | null
    pH: number | null
    dissolvedOxygen: number | null
    quality: $Enums.WaterQuality | null
    notes: string | null
  }

  export type MeasurementCountAggregateOutputType = {
    id: number
    waterBodyId: number
    date: number
    waterLevel: number
    waterTemp: number
    airTemp: number
    transparency: number
    pH: number
    dissolvedOxygen: number
    quality: number
    notes: number
    _all: number
  }


  export type MeasurementAvgAggregateInputType = {
    id?: true
    waterBodyId?: true
    waterLevel?: true
    waterTemp?: true
    airTemp?: true
    transparency?: true
    pH?: true
    dissolvedOxygen?: true
  }

  export type MeasurementSumAggregateInputType = {
    id?: true
    waterBodyId?: true
    waterLevel?: true
    waterTemp?: true
    airTemp?: true
    transparency?: true
    pH?: true
    dissolvedOxygen?: true
  }

  export type MeasurementMinAggregateInputType = {
    id?: true
    waterBodyId?: true
    date?: true
    waterLevel?: true
    waterTemp?: true
    airTemp?: true
    transparency?: true
    pH?: true
    dissolvedOxygen?: true
    quality?: true
    notes?: true
  }

  export type MeasurementMaxAggregateInputType = {
    id?: true
    waterBodyId?: true
    date?: true
    waterLevel?: true
    waterTemp?: true
    airTemp?: true
    transparency?: true
    pH?: true
    dissolvedOxygen?: true
    quality?: true
    notes?: true
  }

  export type MeasurementCountAggregateInputType = {
    id?: true
    waterBodyId?: true
    date?: true
    waterLevel?: true
    waterTemp?: true
    airTemp?: true
    transparency?: true
    pH?: true
    dissolvedOxygen?: true
    quality?: true
    notes?: true
    _all?: true
  }

  export type MeasurementAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Measurement to aggregate.
     */
    where?: MeasurementWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Measurements to fetch.
     */
    orderBy?: MeasurementOrderByWithRelationInput | MeasurementOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: MeasurementWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Measurements from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Measurements.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Measurements
    **/
    _count?: true | MeasurementCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: MeasurementAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: MeasurementSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: MeasurementMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: MeasurementMaxAggregateInputType
  }

  export type GetMeasurementAggregateType<T extends MeasurementAggregateArgs> = {
        [P in keyof T & keyof AggregateMeasurement]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateMeasurement[P]>
      : GetScalarType<T[P], AggregateMeasurement[P]>
  }




  export type MeasurementGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: MeasurementWhereInput
    orderBy?: MeasurementOrderByWithAggregationInput | MeasurementOrderByWithAggregationInput[]
    by: MeasurementScalarFieldEnum[] | MeasurementScalarFieldEnum
    having?: MeasurementScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: MeasurementCountAggregateInputType | true
    _avg?: MeasurementAvgAggregateInputType
    _sum?: MeasurementSumAggregateInputType
    _min?: MeasurementMinAggregateInputType
    _max?: MeasurementMaxAggregateInputType
  }

  export type MeasurementGroupByOutputType = {
    id: number
    waterBodyId: number
    date: Date
    waterLevel: number | null
    waterTemp: number | null
    airTemp: number | null
    transparency: number | null
    pH: number | null
    dissolvedOxygen: number | null
    quality: $Enums.WaterQuality | null
    notes: string | null
    _count: MeasurementCountAggregateOutputType | null
    _avg: MeasurementAvgAggregateOutputType | null
    _sum: MeasurementSumAggregateOutputType | null
    _min: MeasurementMinAggregateOutputType | null
    _max: MeasurementMaxAggregateOutputType | null
  }

  type GetMeasurementGroupByPayload<T extends MeasurementGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<MeasurementGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof MeasurementGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], MeasurementGroupByOutputType[P]>
            : GetScalarType<T[P], MeasurementGroupByOutputType[P]>
        }
      >
    >


  export type MeasurementSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    waterBodyId?: boolean
    date?: boolean
    waterLevel?: boolean
    waterTemp?: boolean
    airTemp?: boolean
    transparency?: boolean
    pH?: boolean
    dissolvedOxygen?: boolean
    quality?: boolean
    notes?: boolean
    waterBody?: boolean | WaterBodyDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["measurement"]>

  export type MeasurementSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    waterBodyId?: boolean
    date?: boolean
    waterLevel?: boolean
    waterTemp?: boolean
    airTemp?: boolean
    transparency?: boolean
    pH?: boolean
    dissolvedOxygen?: boolean
    quality?: boolean
    notes?: boolean
    waterBody?: boolean | WaterBodyDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["measurement"]>

  export type MeasurementSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    waterBodyId?: boolean
    date?: boolean
    waterLevel?: boolean
    waterTemp?: boolean
    airTemp?: boolean
    transparency?: boolean
    pH?: boolean
    dissolvedOxygen?: boolean
    quality?: boolean
    notes?: boolean
    waterBody?: boolean | WaterBodyDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["measurement"]>

  export type MeasurementSelectScalar = {
    id?: boolean
    waterBodyId?: boolean
    date?: boolean
    waterLevel?: boolean
    waterTemp?: boolean
    airTemp?: boolean
    transparency?: boolean
    pH?: boolean
    dissolvedOxygen?: boolean
    quality?: boolean
    notes?: boolean
  }

  export type MeasurementOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "waterBodyId" | "date" | "waterLevel" | "waterTemp" | "airTemp" | "transparency" | "pH" | "dissolvedOxygen" | "quality" | "notes", ExtArgs["result"]["measurement"]>
  export type MeasurementInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    waterBody?: boolean | WaterBodyDefaultArgs<ExtArgs>
  }
  export type MeasurementIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    waterBody?: boolean | WaterBodyDefaultArgs<ExtArgs>
  }
  export type MeasurementIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    waterBody?: boolean | WaterBodyDefaultArgs<ExtArgs>
  }

  export type $MeasurementPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Measurement"
    objects: {
      waterBody: Prisma.$WaterBodyPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      waterBodyId: number
      date: Date
      waterLevel: number | null
      waterTemp: number | null
      airTemp: number | null
      transparency: number | null
      pH: number | null
      dissolvedOxygen: number | null
      quality: $Enums.WaterQuality | null
      notes: string | null
    }, ExtArgs["result"]["measurement"]>
    composites: {}
  }

  type MeasurementGetPayload<S extends boolean | null | undefined | MeasurementDefaultArgs> = $Result.GetResult<Prisma.$MeasurementPayload, S>

  type MeasurementCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<MeasurementFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: MeasurementCountAggregateInputType | true
    }

  export interface MeasurementDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Measurement'], meta: { name: 'Measurement' } }
    /**
     * Find zero or one Measurement that matches the filter.
     * @param {MeasurementFindUniqueArgs} args - Arguments to find a Measurement
     * @example
     * // Get one Measurement
     * const measurement = await prisma.measurement.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends MeasurementFindUniqueArgs>(args: SelectSubset<T, MeasurementFindUniqueArgs<ExtArgs>>): Prisma__MeasurementClient<$Result.GetResult<Prisma.$MeasurementPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Measurement that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {MeasurementFindUniqueOrThrowArgs} args - Arguments to find a Measurement
     * @example
     * // Get one Measurement
     * const measurement = await prisma.measurement.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends MeasurementFindUniqueOrThrowArgs>(args: SelectSubset<T, MeasurementFindUniqueOrThrowArgs<ExtArgs>>): Prisma__MeasurementClient<$Result.GetResult<Prisma.$MeasurementPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Measurement that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MeasurementFindFirstArgs} args - Arguments to find a Measurement
     * @example
     * // Get one Measurement
     * const measurement = await prisma.measurement.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends MeasurementFindFirstArgs>(args?: SelectSubset<T, MeasurementFindFirstArgs<ExtArgs>>): Prisma__MeasurementClient<$Result.GetResult<Prisma.$MeasurementPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Measurement that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MeasurementFindFirstOrThrowArgs} args - Arguments to find a Measurement
     * @example
     * // Get one Measurement
     * const measurement = await prisma.measurement.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends MeasurementFindFirstOrThrowArgs>(args?: SelectSubset<T, MeasurementFindFirstOrThrowArgs<ExtArgs>>): Prisma__MeasurementClient<$Result.GetResult<Prisma.$MeasurementPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Measurements that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MeasurementFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Measurements
     * const measurements = await prisma.measurement.findMany()
     * 
     * // Get first 10 Measurements
     * const measurements = await prisma.measurement.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const measurementWithIdOnly = await prisma.measurement.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends MeasurementFindManyArgs>(args?: SelectSubset<T, MeasurementFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MeasurementPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Measurement.
     * @param {MeasurementCreateArgs} args - Arguments to create a Measurement.
     * @example
     * // Create one Measurement
     * const Measurement = await prisma.measurement.create({
     *   data: {
     *     // ... data to create a Measurement
     *   }
     * })
     * 
     */
    create<T extends MeasurementCreateArgs>(args: SelectSubset<T, MeasurementCreateArgs<ExtArgs>>): Prisma__MeasurementClient<$Result.GetResult<Prisma.$MeasurementPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Measurements.
     * @param {MeasurementCreateManyArgs} args - Arguments to create many Measurements.
     * @example
     * // Create many Measurements
     * const measurement = await prisma.measurement.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends MeasurementCreateManyArgs>(args?: SelectSubset<T, MeasurementCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Measurements and returns the data saved in the database.
     * @param {MeasurementCreateManyAndReturnArgs} args - Arguments to create many Measurements.
     * @example
     * // Create many Measurements
     * const measurement = await prisma.measurement.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Measurements and only return the `id`
     * const measurementWithIdOnly = await prisma.measurement.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends MeasurementCreateManyAndReturnArgs>(args?: SelectSubset<T, MeasurementCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MeasurementPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Measurement.
     * @param {MeasurementDeleteArgs} args - Arguments to delete one Measurement.
     * @example
     * // Delete one Measurement
     * const Measurement = await prisma.measurement.delete({
     *   where: {
     *     // ... filter to delete one Measurement
     *   }
     * })
     * 
     */
    delete<T extends MeasurementDeleteArgs>(args: SelectSubset<T, MeasurementDeleteArgs<ExtArgs>>): Prisma__MeasurementClient<$Result.GetResult<Prisma.$MeasurementPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Measurement.
     * @param {MeasurementUpdateArgs} args - Arguments to update one Measurement.
     * @example
     * // Update one Measurement
     * const measurement = await prisma.measurement.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends MeasurementUpdateArgs>(args: SelectSubset<T, MeasurementUpdateArgs<ExtArgs>>): Prisma__MeasurementClient<$Result.GetResult<Prisma.$MeasurementPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Measurements.
     * @param {MeasurementDeleteManyArgs} args - Arguments to filter Measurements to delete.
     * @example
     * // Delete a few Measurements
     * const { count } = await prisma.measurement.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends MeasurementDeleteManyArgs>(args?: SelectSubset<T, MeasurementDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Measurements.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MeasurementUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Measurements
     * const measurement = await prisma.measurement.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends MeasurementUpdateManyArgs>(args: SelectSubset<T, MeasurementUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Measurements and returns the data updated in the database.
     * @param {MeasurementUpdateManyAndReturnArgs} args - Arguments to update many Measurements.
     * @example
     * // Update many Measurements
     * const measurement = await prisma.measurement.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Measurements and only return the `id`
     * const measurementWithIdOnly = await prisma.measurement.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends MeasurementUpdateManyAndReturnArgs>(args: SelectSubset<T, MeasurementUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MeasurementPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Measurement.
     * @param {MeasurementUpsertArgs} args - Arguments to update or create a Measurement.
     * @example
     * // Update or create a Measurement
     * const measurement = await prisma.measurement.upsert({
     *   create: {
     *     // ... data to create a Measurement
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Measurement we want to update
     *   }
     * })
     */
    upsert<T extends MeasurementUpsertArgs>(args: SelectSubset<T, MeasurementUpsertArgs<ExtArgs>>): Prisma__MeasurementClient<$Result.GetResult<Prisma.$MeasurementPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Measurements.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MeasurementCountArgs} args - Arguments to filter Measurements to count.
     * @example
     * // Count the number of Measurements
     * const count = await prisma.measurement.count({
     *   where: {
     *     // ... the filter for the Measurements we want to count
     *   }
     * })
    **/
    count<T extends MeasurementCountArgs>(
      args?: Subset<T, MeasurementCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], MeasurementCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Measurement.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MeasurementAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends MeasurementAggregateArgs>(args: Subset<T, MeasurementAggregateArgs>): Prisma.PrismaPromise<GetMeasurementAggregateType<T>>

    /**
     * Group by Measurement.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MeasurementGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends MeasurementGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: MeasurementGroupByArgs['orderBy'] }
        : { orderBy?: MeasurementGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, MeasurementGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetMeasurementGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Measurement model
   */
  readonly fields: MeasurementFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Measurement.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__MeasurementClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    waterBody<T extends WaterBodyDefaultArgs<ExtArgs> = {}>(args?: Subset<T, WaterBodyDefaultArgs<ExtArgs>>): Prisma__WaterBodyClient<$Result.GetResult<Prisma.$WaterBodyPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Measurement model
   */
  interface MeasurementFieldRefs {
    readonly id: FieldRef<"Measurement", 'Int'>
    readonly waterBodyId: FieldRef<"Measurement", 'Int'>
    readonly date: FieldRef<"Measurement", 'DateTime'>
    readonly waterLevel: FieldRef<"Measurement", 'Float'>
    readonly waterTemp: FieldRef<"Measurement", 'Float'>
    readonly airTemp: FieldRef<"Measurement", 'Float'>
    readonly transparency: FieldRef<"Measurement", 'Float'>
    readonly pH: FieldRef<"Measurement", 'Float'>
    readonly dissolvedOxygen: FieldRef<"Measurement", 'Float'>
    readonly quality: FieldRef<"Measurement", 'WaterQuality'>
    readonly notes: FieldRef<"Measurement", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Measurement findUnique
   */
  export type MeasurementFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Measurement
     */
    select?: MeasurementSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Measurement
     */
    omit?: MeasurementOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MeasurementInclude<ExtArgs> | null
    /**
     * Filter, which Measurement to fetch.
     */
    where: MeasurementWhereUniqueInput
  }

  /**
   * Measurement findUniqueOrThrow
   */
  export type MeasurementFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Measurement
     */
    select?: MeasurementSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Measurement
     */
    omit?: MeasurementOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MeasurementInclude<ExtArgs> | null
    /**
     * Filter, which Measurement to fetch.
     */
    where: MeasurementWhereUniqueInput
  }

  /**
   * Measurement findFirst
   */
  export type MeasurementFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Measurement
     */
    select?: MeasurementSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Measurement
     */
    omit?: MeasurementOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MeasurementInclude<ExtArgs> | null
    /**
     * Filter, which Measurement to fetch.
     */
    where?: MeasurementWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Measurements to fetch.
     */
    orderBy?: MeasurementOrderByWithRelationInput | MeasurementOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Measurements.
     */
    cursor?: MeasurementWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Measurements from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Measurements.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Measurements.
     */
    distinct?: MeasurementScalarFieldEnum | MeasurementScalarFieldEnum[]
  }

  /**
   * Measurement findFirstOrThrow
   */
  export type MeasurementFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Measurement
     */
    select?: MeasurementSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Measurement
     */
    omit?: MeasurementOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MeasurementInclude<ExtArgs> | null
    /**
     * Filter, which Measurement to fetch.
     */
    where?: MeasurementWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Measurements to fetch.
     */
    orderBy?: MeasurementOrderByWithRelationInput | MeasurementOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Measurements.
     */
    cursor?: MeasurementWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Measurements from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Measurements.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Measurements.
     */
    distinct?: MeasurementScalarFieldEnum | MeasurementScalarFieldEnum[]
  }

  /**
   * Measurement findMany
   */
  export type MeasurementFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Measurement
     */
    select?: MeasurementSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Measurement
     */
    omit?: MeasurementOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MeasurementInclude<ExtArgs> | null
    /**
     * Filter, which Measurements to fetch.
     */
    where?: MeasurementWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Measurements to fetch.
     */
    orderBy?: MeasurementOrderByWithRelationInput | MeasurementOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Measurements.
     */
    cursor?: MeasurementWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Measurements from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Measurements.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Measurements.
     */
    distinct?: MeasurementScalarFieldEnum | MeasurementScalarFieldEnum[]
  }

  /**
   * Measurement create
   */
  export type MeasurementCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Measurement
     */
    select?: MeasurementSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Measurement
     */
    omit?: MeasurementOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MeasurementInclude<ExtArgs> | null
    /**
     * The data needed to create a Measurement.
     */
    data: XOR<MeasurementCreateInput, MeasurementUncheckedCreateInput>
  }

  /**
   * Measurement createMany
   */
  export type MeasurementCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Measurements.
     */
    data: MeasurementCreateManyInput | MeasurementCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Measurement createManyAndReturn
   */
  export type MeasurementCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Measurement
     */
    select?: MeasurementSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Measurement
     */
    omit?: MeasurementOmit<ExtArgs> | null
    /**
     * The data used to create many Measurements.
     */
    data: MeasurementCreateManyInput | MeasurementCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MeasurementIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Measurement update
   */
  export type MeasurementUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Measurement
     */
    select?: MeasurementSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Measurement
     */
    omit?: MeasurementOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MeasurementInclude<ExtArgs> | null
    /**
     * The data needed to update a Measurement.
     */
    data: XOR<MeasurementUpdateInput, MeasurementUncheckedUpdateInput>
    /**
     * Choose, which Measurement to update.
     */
    where: MeasurementWhereUniqueInput
  }

  /**
   * Measurement updateMany
   */
  export type MeasurementUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Measurements.
     */
    data: XOR<MeasurementUpdateManyMutationInput, MeasurementUncheckedUpdateManyInput>
    /**
     * Filter which Measurements to update
     */
    where?: MeasurementWhereInput
    /**
     * Limit how many Measurements to update.
     */
    limit?: number
  }

  /**
   * Measurement updateManyAndReturn
   */
  export type MeasurementUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Measurement
     */
    select?: MeasurementSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Measurement
     */
    omit?: MeasurementOmit<ExtArgs> | null
    /**
     * The data used to update Measurements.
     */
    data: XOR<MeasurementUpdateManyMutationInput, MeasurementUncheckedUpdateManyInput>
    /**
     * Filter which Measurements to update
     */
    where?: MeasurementWhereInput
    /**
     * Limit how many Measurements to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MeasurementIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Measurement upsert
   */
  export type MeasurementUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Measurement
     */
    select?: MeasurementSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Measurement
     */
    omit?: MeasurementOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MeasurementInclude<ExtArgs> | null
    /**
     * The filter to search for the Measurement to update in case it exists.
     */
    where: MeasurementWhereUniqueInput
    /**
     * In case the Measurement found by the `where` argument doesn't exist, create a new Measurement with this data.
     */
    create: XOR<MeasurementCreateInput, MeasurementUncheckedCreateInput>
    /**
     * In case the Measurement was found with the provided `where` argument, update it with this data.
     */
    update: XOR<MeasurementUpdateInput, MeasurementUncheckedUpdateInput>
  }

  /**
   * Measurement delete
   */
  export type MeasurementDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Measurement
     */
    select?: MeasurementSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Measurement
     */
    omit?: MeasurementOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MeasurementInclude<ExtArgs> | null
    /**
     * Filter which Measurement to delete.
     */
    where: MeasurementWhereUniqueInput
  }

  /**
   * Measurement deleteMany
   */
  export type MeasurementDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Measurements to delete
     */
    where?: MeasurementWhereInput
    /**
     * Limit how many Measurements to delete.
     */
    limit?: number
  }

  /**
   * Measurement without action
   */
  export type MeasurementDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Measurement
     */
    select?: MeasurementSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Measurement
     */
    omit?: MeasurementOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MeasurementInclude<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const UserScalarFieldEnum: {
    id: 'id',
    login: 'login',
    email: 'email',
    password: 'password',
    avatarUrl: 'avatarUrl',
    role: 'role',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type UserScalarFieldEnum = (typeof UserScalarFieldEnum)[keyof typeof UserScalarFieldEnum]


  export const WaterBodyScalarFieldEnum: {
    id: 'id',
    name: 'name',
    type: 'type',
    latitude: 'latitude',
    longitude: 'longitude',
    area: 'area',
    depth: 'depth',
    district: 'district',
    locationDesc: 'locationDesc',
    region: 'region',
    description: 'description',
    imageUrl: 'imageUrl',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type WaterBodyScalarFieldEnum = (typeof WaterBodyScalarFieldEnum)[keyof typeof WaterBodyScalarFieldEnum]


  export const WaterBodyPassportScalarFieldEnum: {
    id: 'id',
    waterBodyId: 'waterBodyId',
    areaHa: 'areaHa',
    overgrowthArea: 'overgrowthArea',
    catchmentArea: 'catchmentArea',
    volume: 'volume',
    shorelineLength: 'shorelineLength',
    altitude: 'altitude',
    iceOnDate: 'iceOnDate',
    iceOffDate: 'iceOffDate',
    mainInflow: 'mainInflow',
    mainOutflow: 'mainOutflow',
    notes: 'notes'
  };

  export type WaterBodyPassportScalarFieldEnum = (typeof WaterBodyPassportScalarFieldEnum)[keyof typeof WaterBodyPassportScalarFieldEnum]


  export const MeasurementScalarFieldEnum: {
    id: 'id',
    waterBodyId: 'waterBodyId',
    date: 'date',
    waterLevel: 'waterLevel',
    waterTemp: 'waterTemp',
    airTemp: 'airTemp',
    transparency: 'transparency',
    pH: 'pH',
    dissolvedOxygen: 'dissolvedOxygen',
    quality: 'quality',
    notes: 'notes'
  };

  export type MeasurementScalarFieldEnum = (typeof MeasurementScalarFieldEnum)[keyof typeof MeasurementScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'Role'
   */
  export type EnumRoleFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Role'>
    


  /**
   * Reference to a field of type 'Role[]'
   */
  export type ListEnumRoleFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Role[]'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'WaterBodyType'
   */
  export type EnumWaterBodyTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'WaterBodyType'>
    


  /**
   * Reference to a field of type 'WaterBodyType[]'
   */
  export type ListEnumWaterBodyTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'WaterBodyType[]'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    


  /**
   * Reference to a field of type 'WaterQuality'
   */
  export type EnumWaterQualityFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'WaterQuality'>
    


  /**
   * Reference to a field of type 'WaterQuality[]'
   */
  export type ListEnumWaterQualityFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'WaterQuality[]'>
    
  /**
   * Deep Input Types
   */


  export type UserWhereInput = {
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    id?: IntFilter<"User"> | number
    login?: StringFilter<"User"> | string
    email?: StringFilter<"User"> | string
    password?: StringFilter<"User"> | string
    avatarUrl?: StringNullableFilter<"User"> | string | null
    role?: EnumRoleFilter<"User"> | $Enums.Role
    createdAt?: DateTimeFilter<"User"> | Date | string
    updatedAt?: DateTimeFilter<"User"> | Date | string
  }

  export type UserOrderByWithRelationInput = {
    id?: SortOrder
    login?: SortOrder
    email?: SortOrder
    password?: SortOrder
    avatarUrl?: SortOrderInput | SortOrder
    role?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UserWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    login?: string
    email?: string
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    password?: StringFilter<"User"> | string
    avatarUrl?: StringNullableFilter<"User"> | string | null
    role?: EnumRoleFilter<"User"> | $Enums.Role
    createdAt?: DateTimeFilter<"User"> | Date | string
    updatedAt?: DateTimeFilter<"User"> | Date | string
  }, "id" | "login" | "email">

  export type UserOrderByWithAggregationInput = {
    id?: SortOrder
    login?: SortOrder
    email?: SortOrder
    password?: SortOrder
    avatarUrl?: SortOrderInput | SortOrder
    role?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: UserCountOrderByAggregateInput
    _avg?: UserAvgOrderByAggregateInput
    _max?: UserMaxOrderByAggregateInput
    _min?: UserMinOrderByAggregateInput
    _sum?: UserSumOrderByAggregateInput
  }

  export type UserScalarWhereWithAggregatesInput = {
    AND?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    OR?: UserScalarWhereWithAggregatesInput[]
    NOT?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"User"> | number
    login?: StringWithAggregatesFilter<"User"> | string
    email?: StringWithAggregatesFilter<"User"> | string
    password?: StringWithAggregatesFilter<"User"> | string
    avatarUrl?: StringNullableWithAggregatesFilter<"User"> | string | null
    role?: EnumRoleWithAggregatesFilter<"User"> | $Enums.Role
    createdAt?: DateTimeWithAggregatesFilter<"User"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"User"> | Date | string
  }

  export type WaterBodyWhereInput = {
    AND?: WaterBodyWhereInput | WaterBodyWhereInput[]
    OR?: WaterBodyWhereInput[]
    NOT?: WaterBodyWhereInput | WaterBodyWhereInput[]
    id?: IntFilter<"WaterBody"> | number
    name?: StringFilter<"WaterBody"> | string
    type?: EnumWaterBodyTypeFilter<"WaterBody"> | $Enums.WaterBodyType
    latitude?: FloatFilter<"WaterBody"> | number
    longitude?: FloatFilter<"WaterBody"> | number
    area?: FloatNullableFilter<"WaterBody"> | number | null
    depth?: FloatNullableFilter<"WaterBody"> | number | null
    district?: StringNullableFilter<"WaterBody"> | string | null
    locationDesc?: StringNullableFilter<"WaterBody"> | string | null
    region?: StringFilter<"WaterBody"> | string
    description?: StringNullableFilter<"WaterBody"> | string | null
    imageUrl?: StringNullableFilter<"WaterBody"> | string | null
    createdAt?: DateTimeFilter<"WaterBody"> | Date | string
    updatedAt?: DateTimeFilter<"WaterBody"> | Date | string
    passport?: XOR<WaterBodyPassportNullableScalarRelationFilter, WaterBodyPassportWhereInput> | null
    measurements?: MeasurementListRelationFilter
  }

  export type WaterBodyOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    type?: SortOrder
    latitude?: SortOrder
    longitude?: SortOrder
    area?: SortOrderInput | SortOrder
    depth?: SortOrderInput | SortOrder
    district?: SortOrderInput | SortOrder
    locationDesc?: SortOrderInput | SortOrder
    region?: SortOrder
    description?: SortOrderInput | SortOrder
    imageUrl?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    passport?: WaterBodyPassportOrderByWithRelationInput
    measurements?: MeasurementOrderByRelationAggregateInput
  }

  export type WaterBodyWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: WaterBodyWhereInput | WaterBodyWhereInput[]
    OR?: WaterBodyWhereInput[]
    NOT?: WaterBodyWhereInput | WaterBodyWhereInput[]
    name?: StringFilter<"WaterBody"> | string
    type?: EnumWaterBodyTypeFilter<"WaterBody"> | $Enums.WaterBodyType
    latitude?: FloatFilter<"WaterBody"> | number
    longitude?: FloatFilter<"WaterBody"> | number
    area?: FloatNullableFilter<"WaterBody"> | number | null
    depth?: FloatNullableFilter<"WaterBody"> | number | null
    district?: StringNullableFilter<"WaterBody"> | string | null
    locationDesc?: StringNullableFilter<"WaterBody"> | string | null
    region?: StringFilter<"WaterBody"> | string
    description?: StringNullableFilter<"WaterBody"> | string | null
    imageUrl?: StringNullableFilter<"WaterBody"> | string | null
    createdAt?: DateTimeFilter<"WaterBody"> | Date | string
    updatedAt?: DateTimeFilter<"WaterBody"> | Date | string
    passport?: XOR<WaterBodyPassportNullableScalarRelationFilter, WaterBodyPassportWhereInput> | null
    measurements?: MeasurementListRelationFilter
  }, "id">

  export type WaterBodyOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    type?: SortOrder
    latitude?: SortOrder
    longitude?: SortOrder
    area?: SortOrderInput | SortOrder
    depth?: SortOrderInput | SortOrder
    district?: SortOrderInput | SortOrder
    locationDesc?: SortOrderInput | SortOrder
    region?: SortOrder
    description?: SortOrderInput | SortOrder
    imageUrl?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: WaterBodyCountOrderByAggregateInput
    _avg?: WaterBodyAvgOrderByAggregateInput
    _max?: WaterBodyMaxOrderByAggregateInput
    _min?: WaterBodyMinOrderByAggregateInput
    _sum?: WaterBodySumOrderByAggregateInput
  }

  export type WaterBodyScalarWhereWithAggregatesInput = {
    AND?: WaterBodyScalarWhereWithAggregatesInput | WaterBodyScalarWhereWithAggregatesInput[]
    OR?: WaterBodyScalarWhereWithAggregatesInput[]
    NOT?: WaterBodyScalarWhereWithAggregatesInput | WaterBodyScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"WaterBody"> | number
    name?: StringWithAggregatesFilter<"WaterBody"> | string
    type?: EnumWaterBodyTypeWithAggregatesFilter<"WaterBody"> | $Enums.WaterBodyType
    latitude?: FloatWithAggregatesFilter<"WaterBody"> | number
    longitude?: FloatWithAggregatesFilter<"WaterBody"> | number
    area?: FloatNullableWithAggregatesFilter<"WaterBody"> | number | null
    depth?: FloatNullableWithAggregatesFilter<"WaterBody"> | number | null
    district?: StringNullableWithAggregatesFilter<"WaterBody"> | string | null
    locationDesc?: StringNullableWithAggregatesFilter<"WaterBody"> | string | null
    region?: StringWithAggregatesFilter<"WaterBody"> | string
    description?: StringNullableWithAggregatesFilter<"WaterBody"> | string | null
    imageUrl?: StringNullableWithAggregatesFilter<"WaterBody"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"WaterBody"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"WaterBody"> | Date | string
  }

  export type WaterBodyPassportWhereInput = {
    AND?: WaterBodyPassportWhereInput | WaterBodyPassportWhereInput[]
    OR?: WaterBodyPassportWhereInput[]
    NOT?: WaterBodyPassportWhereInput | WaterBodyPassportWhereInput[]
    id?: IntFilter<"WaterBodyPassport"> | number
    waterBodyId?: IntFilter<"WaterBodyPassport"> | number
    areaHa?: FloatNullableFilter<"WaterBodyPassport"> | number | null
    overgrowthArea?: FloatNullableFilter<"WaterBodyPassport"> | number | null
    catchmentArea?: FloatNullableFilter<"WaterBodyPassport"> | number | null
    volume?: FloatNullableFilter<"WaterBodyPassport"> | number | null
    shorelineLength?: FloatNullableFilter<"WaterBodyPassport"> | number | null
    altitude?: FloatNullableFilter<"WaterBodyPassport"> | number | null
    iceOnDate?: DateTimeNullableFilter<"WaterBodyPassport"> | Date | string | null
    iceOffDate?: DateTimeNullableFilter<"WaterBodyPassport"> | Date | string | null
    mainInflow?: StringNullableFilter<"WaterBodyPassport"> | string | null
    mainOutflow?: StringNullableFilter<"WaterBodyPassport"> | string | null
    notes?: StringNullableFilter<"WaterBodyPassport"> | string | null
    waterBody?: XOR<WaterBodyScalarRelationFilter, WaterBodyWhereInput>
  }

  export type WaterBodyPassportOrderByWithRelationInput = {
    id?: SortOrder
    waterBodyId?: SortOrder
    areaHa?: SortOrderInput | SortOrder
    overgrowthArea?: SortOrderInput | SortOrder
    catchmentArea?: SortOrderInput | SortOrder
    volume?: SortOrderInput | SortOrder
    shorelineLength?: SortOrderInput | SortOrder
    altitude?: SortOrderInput | SortOrder
    iceOnDate?: SortOrderInput | SortOrder
    iceOffDate?: SortOrderInput | SortOrder
    mainInflow?: SortOrderInput | SortOrder
    mainOutflow?: SortOrderInput | SortOrder
    notes?: SortOrderInput | SortOrder
    waterBody?: WaterBodyOrderByWithRelationInput
  }

  export type WaterBodyPassportWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    waterBodyId?: number
    AND?: WaterBodyPassportWhereInput | WaterBodyPassportWhereInput[]
    OR?: WaterBodyPassportWhereInput[]
    NOT?: WaterBodyPassportWhereInput | WaterBodyPassportWhereInput[]
    areaHa?: FloatNullableFilter<"WaterBodyPassport"> | number | null
    overgrowthArea?: FloatNullableFilter<"WaterBodyPassport"> | number | null
    catchmentArea?: FloatNullableFilter<"WaterBodyPassport"> | number | null
    volume?: FloatNullableFilter<"WaterBodyPassport"> | number | null
    shorelineLength?: FloatNullableFilter<"WaterBodyPassport"> | number | null
    altitude?: FloatNullableFilter<"WaterBodyPassport"> | number | null
    iceOnDate?: DateTimeNullableFilter<"WaterBodyPassport"> | Date | string | null
    iceOffDate?: DateTimeNullableFilter<"WaterBodyPassport"> | Date | string | null
    mainInflow?: StringNullableFilter<"WaterBodyPassport"> | string | null
    mainOutflow?: StringNullableFilter<"WaterBodyPassport"> | string | null
    notes?: StringNullableFilter<"WaterBodyPassport"> | string | null
    waterBody?: XOR<WaterBodyScalarRelationFilter, WaterBodyWhereInput>
  }, "id" | "waterBodyId">

  export type WaterBodyPassportOrderByWithAggregationInput = {
    id?: SortOrder
    waterBodyId?: SortOrder
    areaHa?: SortOrderInput | SortOrder
    overgrowthArea?: SortOrderInput | SortOrder
    catchmentArea?: SortOrderInput | SortOrder
    volume?: SortOrderInput | SortOrder
    shorelineLength?: SortOrderInput | SortOrder
    altitude?: SortOrderInput | SortOrder
    iceOnDate?: SortOrderInput | SortOrder
    iceOffDate?: SortOrderInput | SortOrder
    mainInflow?: SortOrderInput | SortOrder
    mainOutflow?: SortOrderInput | SortOrder
    notes?: SortOrderInput | SortOrder
    _count?: WaterBodyPassportCountOrderByAggregateInput
    _avg?: WaterBodyPassportAvgOrderByAggregateInput
    _max?: WaterBodyPassportMaxOrderByAggregateInput
    _min?: WaterBodyPassportMinOrderByAggregateInput
    _sum?: WaterBodyPassportSumOrderByAggregateInput
  }

  export type WaterBodyPassportScalarWhereWithAggregatesInput = {
    AND?: WaterBodyPassportScalarWhereWithAggregatesInput | WaterBodyPassportScalarWhereWithAggregatesInput[]
    OR?: WaterBodyPassportScalarWhereWithAggregatesInput[]
    NOT?: WaterBodyPassportScalarWhereWithAggregatesInput | WaterBodyPassportScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"WaterBodyPassport"> | number
    waterBodyId?: IntWithAggregatesFilter<"WaterBodyPassport"> | number
    areaHa?: FloatNullableWithAggregatesFilter<"WaterBodyPassport"> | number | null
    overgrowthArea?: FloatNullableWithAggregatesFilter<"WaterBodyPassport"> | number | null
    catchmentArea?: FloatNullableWithAggregatesFilter<"WaterBodyPassport"> | number | null
    volume?: FloatNullableWithAggregatesFilter<"WaterBodyPassport"> | number | null
    shorelineLength?: FloatNullableWithAggregatesFilter<"WaterBodyPassport"> | number | null
    altitude?: FloatNullableWithAggregatesFilter<"WaterBodyPassport"> | number | null
    iceOnDate?: DateTimeNullableWithAggregatesFilter<"WaterBodyPassport"> | Date | string | null
    iceOffDate?: DateTimeNullableWithAggregatesFilter<"WaterBodyPassport"> | Date | string | null
    mainInflow?: StringNullableWithAggregatesFilter<"WaterBodyPassport"> | string | null
    mainOutflow?: StringNullableWithAggregatesFilter<"WaterBodyPassport"> | string | null
    notes?: StringNullableWithAggregatesFilter<"WaterBodyPassport"> | string | null
  }

  export type MeasurementWhereInput = {
    AND?: MeasurementWhereInput | MeasurementWhereInput[]
    OR?: MeasurementWhereInput[]
    NOT?: MeasurementWhereInput | MeasurementWhereInput[]
    id?: IntFilter<"Measurement"> | number
    waterBodyId?: IntFilter<"Measurement"> | number
    date?: DateTimeFilter<"Measurement"> | Date | string
    waterLevel?: FloatNullableFilter<"Measurement"> | number | null
    waterTemp?: FloatNullableFilter<"Measurement"> | number | null
    airTemp?: FloatNullableFilter<"Measurement"> | number | null
    transparency?: FloatNullableFilter<"Measurement"> | number | null
    pH?: FloatNullableFilter<"Measurement"> | number | null
    dissolvedOxygen?: FloatNullableFilter<"Measurement"> | number | null
    quality?: EnumWaterQualityNullableFilter<"Measurement"> | $Enums.WaterQuality | null
    notes?: StringNullableFilter<"Measurement"> | string | null
    waterBody?: XOR<WaterBodyScalarRelationFilter, WaterBodyWhereInput>
  }

  export type MeasurementOrderByWithRelationInput = {
    id?: SortOrder
    waterBodyId?: SortOrder
    date?: SortOrder
    waterLevel?: SortOrderInput | SortOrder
    waterTemp?: SortOrderInput | SortOrder
    airTemp?: SortOrderInput | SortOrder
    transparency?: SortOrderInput | SortOrder
    pH?: SortOrderInput | SortOrder
    dissolvedOxygen?: SortOrderInput | SortOrder
    quality?: SortOrderInput | SortOrder
    notes?: SortOrderInput | SortOrder
    waterBody?: WaterBodyOrderByWithRelationInput
  }

  export type MeasurementWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: MeasurementWhereInput | MeasurementWhereInput[]
    OR?: MeasurementWhereInput[]
    NOT?: MeasurementWhereInput | MeasurementWhereInput[]
    waterBodyId?: IntFilter<"Measurement"> | number
    date?: DateTimeFilter<"Measurement"> | Date | string
    waterLevel?: FloatNullableFilter<"Measurement"> | number | null
    waterTemp?: FloatNullableFilter<"Measurement"> | number | null
    airTemp?: FloatNullableFilter<"Measurement"> | number | null
    transparency?: FloatNullableFilter<"Measurement"> | number | null
    pH?: FloatNullableFilter<"Measurement"> | number | null
    dissolvedOxygen?: FloatNullableFilter<"Measurement"> | number | null
    quality?: EnumWaterQualityNullableFilter<"Measurement"> | $Enums.WaterQuality | null
    notes?: StringNullableFilter<"Measurement"> | string | null
    waterBody?: XOR<WaterBodyScalarRelationFilter, WaterBodyWhereInput>
  }, "id">

  export type MeasurementOrderByWithAggregationInput = {
    id?: SortOrder
    waterBodyId?: SortOrder
    date?: SortOrder
    waterLevel?: SortOrderInput | SortOrder
    waterTemp?: SortOrderInput | SortOrder
    airTemp?: SortOrderInput | SortOrder
    transparency?: SortOrderInput | SortOrder
    pH?: SortOrderInput | SortOrder
    dissolvedOxygen?: SortOrderInput | SortOrder
    quality?: SortOrderInput | SortOrder
    notes?: SortOrderInput | SortOrder
    _count?: MeasurementCountOrderByAggregateInput
    _avg?: MeasurementAvgOrderByAggregateInput
    _max?: MeasurementMaxOrderByAggregateInput
    _min?: MeasurementMinOrderByAggregateInput
    _sum?: MeasurementSumOrderByAggregateInput
  }

  export type MeasurementScalarWhereWithAggregatesInput = {
    AND?: MeasurementScalarWhereWithAggregatesInput | MeasurementScalarWhereWithAggregatesInput[]
    OR?: MeasurementScalarWhereWithAggregatesInput[]
    NOT?: MeasurementScalarWhereWithAggregatesInput | MeasurementScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Measurement"> | number
    waterBodyId?: IntWithAggregatesFilter<"Measurement"> | number
    date?: DateTimeWithAggregatesFilter<"Measurement"> | Date | string
    waterLevel?: FloatNullableWithAggregatesFilter<"Measurement"> | number | null
    waterTemp?: FloatNullableWithAggregatesFilter<"Measurement"> | number | null
    airTemp?: FloatNullableWithAggregatesFilter<"Measurement"> | number | null
    transparency?: FloatNullableWithAggregatesFilter<"Measurement"> | number | null
    pH?: FloatNullableWithAggregatesFilter<"Measurement"> | number | null
    dissolvedOxygen?: FloatNullableWithAggregatesFilter<"Measurement"> | number | null
    quality?: EnumWaterQualityNullableWithAggregatesFilter<"Measurement"> | $Enums.WaterQuality | null
    notes?: StringNullableWithAggregatesFilter<"Measurement"> | string | null
  }

  export type UserCreateInput = {
    login: string
    email: string
    password: string
    avatarUrl?: string | null
    role?: $Enums.Role
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type UserUncheckedCreateInput = {
    id?: number
    login: string
    email: string
    password: string
    avatarUrl?: string | null
    role?: $Enums.Role
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type UserUpdateInput = {
    login?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    login?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserCreateManyInput = {
    id?: number
    login: string
    email: string
    password: string
    avatarUrl?: string | null
    role?: $Enums.Role
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type UserUpdateManyMutationInput = {
    login?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    login?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    avatarUrl?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WaterBodyCreateInput = {
    name: string
    type: $Enums.WaterBodyType
    latitude: number
    longitude: number
    area?: number | null
    depth?: number | null
    district?: string | null
    locationDesc?: string | null
    region?: string
    description?: string | null
    imageUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    passport?: WaterBodyPassportCreateNestedOneWithoutWaterBodyInput
    measurements?: MeasurementCreateNestedManyWithoutWaterBodyInput
  }

  export type WaterBodyUncheckedCreateInput = {
    id?: number
    name: string
    type: $Enums.WaterBodyType
    latitude: number
    longitude: number
    area?: number | null
    depth?: number | null
    district?: string | null
    locationDesc?: string | null
    region?: string
    description?: string | null
    imageUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    passport?: WaterBodyPassportUncheckedCreateNestedOneWithoutWaterBodyInput
    measurements?: MeasurementUncheckedCreateNestedManyWithoutWaterBodyInput
  }

  export type WaterBodyUpdateInput = {
    name?: StringFieldUpdateOperationsInput | string
    type?: EnumWaterBodyTypeFieldUpdateOperationsInput | $Enums.WaterBodyType
    latitude?: FloatFieldUpdateOperationsInput | number
    longitude?: FloatFieldUpdateOperationsInput | number
    area?: NullableFloatFieldUpdateOperationsInput | number | null
    depth?: NullableFloatFieldUpdateOperationsInput | number | null
    district?: NullableStringFieldUpdateOperationsInput | string | null
    locationDesc?: NullableStringFieldUpdateOperationsInput | string | null
    region?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    imageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    passport?: WaterBodyPassportUpdateOneWithoutWaterBodyNestedInput
    measurements?: MeasurementUpdateManyWithoutWaterBodyNestedInput
  }

  export type WaterBodyUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    type?: EnumWaterBodyTypeFieldUpdateOperationsInput | $Enums.WaterBodyType
    latitude?: FloatFieldUpdateOperationsInput | number
    longitude?: FloatFieldUpdateOperationsInput | number
    area?: NullableFloatFieldUpdateOperationsInput | number | null
    depth?: NullableFloatFieldUpdateOperationsInput | number | null
    district?: NullableStringFieldUpdateOperationsInput | string | null
    locationDesc?: NullableStringFieldUpdateOperationsInput | string | null
    region?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    imageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    passport?: WaterBodyPassportUncheckedUpdateOneWithoutWaterBodyNestedInput
    measurements?: MeasurementUncheckedUpdateManyWithoutWaterBodyNestedInput
  }

  export type WaterBodyCreateManyInput = {
    id?: number
    name: string
    type: $Enums.WaterBodyType
    latitude: number
    longitude: number
    area?: number | null
    depth?: number | null
    district?: string | null
    locationDesc?: string | null
    region?: string
    description?: string | null
    imageUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type WaterBodyUpdateManyMutationInput = {
    name?: StringFieldUpdateOperationsInput | string
    type?: EnumWaterBodyTypeFieldUpdateOperationsInput | $Enums.WaterBodyType
    latitude?: FloatFieldUpdateOperationsInput | number
    longitude?: FloatFieldUpdateOperationsInput | number
    area?: NullableFloatFieldUpdateOperationsInput | number | null
    depth?: NullableFloatFieldUpdateOperationsInput | number | null
    district?: NullableStringFieldUpdateOperationsInput | string | null
    locationDesc?: NullableStringFieldUpdateOperationsInput | string | null
    region?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    imageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WaterBodyUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    type?: EnumWaterBodyTypeFieldUpdateOperationsInput | $Enums.WaterBodyType
    latitude?: FloatFieldUpdateOperationsInput | number
    longitude?: FloatFieldUpdateOperationsInput | number
    area?: NullableFloatFieldUpdateOperationsInput | number | null
    depth?: NullableFloatFieldUpdateOperationsInput | number | null
    district?: NullableStringFieldUpdateOperationsInput | string | null
    locationDesc?: NullableStringFieldUpdateOperationsInput | string | null
    region?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    imageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type WaterBodyPassportCreateInput = {
    areaHa?: number | null
    overgrowthArea?: number | null
    catchmentArea?: number | null
    volume?: number | null
    shorelineLength?: number | null
    altitude?: number | null
    iceOnDate?: Date | string | null
    iceOffDate?: Date | string | null
    mainInflow?: string | null
    mainOutflow?: string | null
    notes?: string | null
    waterBody: WaterBodyCreateNestedOneWithoutPassportInput
  }

  export type WaterBodyPassportUncheckedCreateInput = {
    id?: number
    waterBodyId: number
    areaHa?: number | null
    overgrowthArea?: number | null
    catchmentArea?: number | null
    volume?: number | null
    shorelineLength?: number | null
    altitude?: number | null
    iceOnDate?: Date | string | null
    iceOffDate?: Date | string | null
    mainInflow?: string | null
    mainOutflow?: string | null
    notes?: string | null
  }

  export type WaterBodyPassportUpdateInput = {
    areaHa?: NullableFloatFieldUpdateOperationsInput | number | null
    overgrowthArea?: NullableFloatFieldUpdateOperationsInput | number | null
    catchmentArea?: NullableFloatFieldUpdateOperationsInput | number | null
    volume?: NullableFloatFieldUpdateOperationsInput | number | null
    shorelineLength?: NullableFloatFieldUpdateOperationsInput | number | null
    altitude?: NullableFloatFieldUpdateOperationsInput | number | null
    iceOnDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    iceOffDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    mainInflow?: NullableStringFieldUpdateOperationsInput | string | null
    mainOutflow?: NullableStringFieldUpdateOperationsInput | string | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    waterBody?: WaterBodyUpdateOneRequiredWithoutPassportNestedInput
  }

  export type WaterBodyPassportUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    waterBodyId?: IntFieldUpdateOperationsInput | number
    areaHa?: NullableFloatFieldUpdateOperationsInput | number | null
    overgrowthArea?: NullableFloatFieldUpdateOperationsInput | number | null
    catchmentArea?: NullableFloatFieldUpdateOperationsInput | number | null
    volume?: NullableFloatFieldUpdateOperationsInput | number | null
    shorelineLength?: NullableFloatFieldUpdateOperationsInput | number | null
    altitude?: NullableFloatFieldUpdateOperationsInput | number | null
    iceOnDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    iceOffDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    mainInflow?: NullableStringFieldUpdateOperationsInput | string | null
    mainOutflow?: NullableStringFieldUpdateOperationsInput | string | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type WaterBodyPassportCreateManyInput = {
    id?: number
    waterBodyId: number
    areaHa?: number | null
    overgrowthArea?: number | null
    catchmentArea?: number | null
    volume?: number | null
    shorelineLength?: number | null
    altitude?: number | null
    iceOnDate?: Date | string | null
    iceOffDate?: Date | string | null
    mainInflow?: string | null
    mainOutflow?: string | null
    notes?: string | null
  }

  export type WaterBodyPassportUpdateManyMutationInput = {
    areaHa?: NullableFloatFieldUpdateOperationsInput | number | null
    overgrowthArea?: NullableFloatFieldUpdateOperationsInput | number | null
    catchmentArea?: NullableFloatFieldUpdateOperationsInput | number | null
    volume?: NullableFloatFieldUpdateOperationsInput | number | null
    shorelineLength?: NullableFloatFieldUpdateOperationsInput | number | null
    altitude?: NullableFloatFieldUpdateOperationsInput | number | null
    iceOnDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    iceOffDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    mainInflow?: NullableStringFieldUpdateOperationsInput | string | null
    mainOutflow?: NullableStringFieldUpdateOperationsInput | string | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type WaterBodyPassportUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    waterBodyId?: IntFieldUpdateOperationsInput | number
    areaHa?: NullableFloatFieldUpdateOperationsInput | number | null
    overgrowthArea?: NullableFloatFieldUpdateOperationsInput | number | null
    catchmentArea?: NullableFloatFieldUpdateOperationsInput | number | null
    volume?: NullableFloatFieldUpdateOperationsInput | number | null
    shorelineLength?: NullableFloatFieldUpdateOperationsInput | number | null
    altitude?: NullableFloatFieldUpdateOperationsInput | number | null
    iceOnDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    iceOffDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    mainInflow?: NullableStringFieldUpdateOperationsInput | string | null
    mainOutflow?: NullableStringFieldUpdateOperationsInput | string | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type MeasurementCreateInput = {
    date?: Date | string
    waterLevel?: number | null
    waterTemp?: number | null
    airTemp?: number | null
    transparency?: number | null
    pH?: number | null
    dissolvedOxygen?: number | null
    quality?: $Enums.WaterQuality | null
    notes?: string | null
    waterBody: WaterBodyCreateNestedOneWithoutMeasurementsInput
  }

  export type MeasurementUncheckedCreateInput = {
    id?: number
    waterBodyId: number
    date?: Date | string
    waterLevel?: number | null
    waterTemp?: number | null
    airTemp?: number | null
    transparency?: number | null
    pH?: number | null
    dissolvedOxygen?: number | null
    quality?: $Enums.WaterQuality | null
    notes?: string | null
  }

  export type MeasurementUpdateInput = {
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    waterLevel?: NullableFloatFieldUpdateOperationsInput | number | null
    waterTemp?: NullableFloatFieldUpdateOperationsInput | number | null
    airTemp?: NullableFloatFieldUpdateOperationsInput | number | null
    transparency?: NullableFloatFieldUpdateOperationsInput | number | null
    pH?: NullableFloatFieldUpdateOperationsInput | number | null
    dissolvedOxygen?: NullableFloatFieldUpdateOperationsInput | number | null
    quality?: NullableEnumWaterQualityFieldUpdateOperationsInput | $Enums.WaterQuality | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    waterBody?: WaterBodyUpdateOneRequiredWithoutMeasurementsNestedInput
  }

  export type MeasurementUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    waterBodyId?: IntFieldUpdateOperationsInput | number
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    waterLevel?: NullableFloatFieldUpdateOperationsInput | number | null
    waterTemp?: NullableFloatFieldUpdateOperationsInput | number | null
    airTemp?: NullableFloatFieldUpdateOperationsInput | number | null
    transparency?: NullableFloatFieldUpdateOperationsInput | number | null
    pH?: NullableFloatFieldUpdateOperationsInput | number | null
    dissolvedOxygen?: NullableFloatFieldUpdateOperationsInput | number | null
    quality?: NullableEnumWaterQualityFieldUpdateOperationsInput | $Enums.WaterQuality | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type MeasurementCreateManyInput = {
    id?: number
    waterBodyId: number
    date?: Date | string
    waterLevel?: number | null
    waterTemp?: number | null
    airTemp?: number | null
    transparency?: number | null
    pH?: number | null
    dissolvedOxygen?: number | null
    quality?: $Enums.WaterQuality | null
    notes?: string | null
  }

  export type MeasurementUpdateManyMutationInput = {
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    waterLevel?: NullableFloatFieldUpdateOperationsInput | number | null
    waterTemp?: NullableFloatFieldUpdateOperationsInput | number | null
    airTemp?: NullableFloatFieldUpdateOperationsInput | number | null
    transparency?: NullableFloatFieldUpdateOperationsInput | number | null
    pH?: NullableFloatFieldUpdateOperationsInput | number | null
    dissolvedOxygen?: NullableFloatFieldUpdateOperationsInput | number | null
    quality?: NullableEnumWaterQualityFieldUpdateOperationsInput | $Enums.WaterQuality | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type MeasurementUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    waterBodyId?: IntFieldUpdateOperationsInput | number
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    waterLevel?: NullableFloatFieldUpdateOperationsInput | number | null
    waterTemp?: NullableFloatFieldUpdateOperationsInput | number | null
    airTemp?: NullableFloatFieldUpdateOperationsInput | number | null
    transparency?: NullableFloatFieldUpdateOperationsInput | number | null
    pH?: NullableFloatFieldUpdateOperationsInput | number | null
    dissolvedOxygen?: NullableFloatFieldUpdateOperationsInput | number | null
    quality?: NullableEnumWaterQualityFieldUpdateOperationsInput | $Enums.WaterQuality | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type EnumRoleFilter<$PrismaModel = never> = {
    equals?: $Enums.Role | EnumRoleFieldRefInput<$PrismaModel>
    in?: $Enums.Role[] | ListEnumRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.Role[] | ListEnumRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumRoleFilter<$PrismaModel> | $Enums.Role
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type UserCountOrderByAggregateInput = {
    id?: SortOrder
    login?: SortOrder
    email?: SortOrder
    password?: SortOrder
    avatarUrl?: SortOrder
    role?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UserAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type UserMaxOrderByAggregateInput = {
    id?: SortOrder
    login?: SortOrder
    email?: SortOrder
    password?: SortOrder
    avatarUrl?: SortOrder
    role?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UserMinOrderByAggregateInput = {
    id?: SortOrder
    login?: SortOrder
    email?: SortOrder
    password?: SortOrder
    avatarUrl?: SortOrder
    role?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UserSumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type EnumRoleWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.Role | EnumRoleFieldRefInput<$PrismaModel>
    in?: $Enums.Role[] | ListEnumRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.Role[] | ListEnumRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumRoleWithAggregatesFilter<$PrismaModel> | $Enums.Role
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumRoleFilter<$PrismaModel>
    _max?: NestedEnumRoleFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type EnumWaterBodyTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.WaterBodyType | EnumWaterBodyTypeFieldRefInput<$PrismaModel>
    in?: $Enums.WaterBodyType[] | ListEnumWaterBodyTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.WaterBodyType[] | ListEnumWaterBodyTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumWaterBodyTypeFilter<$PrismaModel> | $Enums.WaterBodyType
  }

  export type FloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type FloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type WaterBodyPassportNullableScalarRelationFilter = {
    is?: WaterBodyPassportWhereInput | null
    isNot?: WaterBodyPassportWhereInput | null
  }

  export type MeasurementListRelationFilter = {
    every?: MeasurementWhereInput
    some?: MeasurementWhereInput
    none?: MeasurementWhereInput
  }

  export type MeasurementOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type WaterBodyCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    type?: SortOrder
    latitude?: SortOrder
    longitude?: SortOrder
    area?: SortOrder
    depth?: SortOrder
    district?: SortOrder
    locationDesc?: SortOrder
    region?: SortOrder
    description?: SortOrder
    imageUrl?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type WaterBodyAvgOrderByAggregateInput = {
    id?: SortOrder
    latitude?: SortOrder
    longitude?: SortOrder
    area?: SortOrder
    depth?: SortOrder
  }

  export type WaterBodyMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    type?: SortOrder
    latitude?: SortOrder
    longitude?: SortOrder
    area?: SortOrder
    depth?: SortOrder
    district?: SortOrder
    locationDesc?: SortOrder
    region?: SortOrder
    description?: SortOrder
    imageUrl?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type WaterBodyMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    type?: SortOrder
    latitude?: SortOrder
    longitude?: SortOrder
    area?: SortOrder
    depth?: SortOrder
    district?: SortOrder
    locationDesc?: SortOrder
    region?: SortOrder
    description?: SortOrder
    imageUrl?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type WaterBodySumOrderByAggregateInput = {
    id?: SortOrder
    latitude?: SortOrder
    longitude?: SortOrder
    area?: SortOrder
    depth?: SortOrder
  }

  export type EnumWaterBodyTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.WaterBodyType | EnumWaterBodyTypeFieldRefInput<$PrismaModel>
    in?: $Enums.WaterBodyType[] | ListEnumWaterBodyTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.WaterBodyType[] | ListEnumWaterBodyTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumWaterBodyTypeWithAggregatesFilter<$PrismaModel> | $Enums.WaterBodyType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumWaterBodyTypeFilter<$PrismaModel>
    _max?: NestedEnumWaterBodyTypeFilter<$PrismaModel>
  }

  export type FloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedFloatFilter<$PrismaModel>
    _min?: NestedFloatFilter<$PrismaModel>
    _max?: NestedFloatFilter<$PrismaModel>
  }

  export type FloatNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedFloatNullableFilter<$PrismaModel>
    _min?: NestedFloatNullableFilter<$PrismaModel>
    _max?: NestedFloatNullableFilter<$PrismaModel>
  }

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type WaterBodyScalarRelationFilter = {
    is?: WaterBodyWhereInput
    isNot?: WaterBodyWhereInput
  }

  export type WaterBodyPassportCountOrderByAggregateInput = {
    id?: SortOrder
    waterBodyId?: SortOrder
    areaHa?: SortOrder
    overgrowthArea?: SortOrder
    catchmentArea?: SortOrder
    volume?: SortOrder
    shorelineLength?: SortOrder
    altitude?: SortOrder
    iceOnDate?: SortOrder
    iceOffDate?: SortOrder
    mainInflow?: SortOrder
    mainOutflow?: SortOrder
    notes?: SortOrder
  }

  export type WaterBodyPassportAvgOrderByAggregateInput = {
    id?: SortOrder
    waterBodyId?: SortOrder
    areaHa?: SortOrder
    overgrowthArea?: SortOrder
    catchmentArea?: SortOrder
    volume?: SortOrder
    shorelineLength?: SortOrder
    altitude?: SortOrder
  }

  export type WaterBodyPassportMaxOrderByAggregateInput = {
    id?: SortOrder
    waterBodyId?: SortOrder
    areaHa?: SortOrder
    overgrowthArea?: SortOrder
    catchmentArea?: SortOrder
    volume?: SortOrder
    shorelineLength?: SortOrder
    altitude?: SortOrder
    iceOnDate?: SortOrder
    iceOffDate?: SortOrder
    mainInflow?: SortOrder
    mainOutflow?: SortOrder
    notes?: SortOrder
  }

  export type WaterBodyPassportMinOrderByAggregateInput = {
    id?: SortOrder
    waterBodyId?: SortOrder
    areaHa?: SortOrder
    overgrowthArea?: SortOrder
    catchmentArea?: SortOrder
    volume?: SortOrder
    shorelineLength?: SortOrder
    altitude?: SortOrder
    iceOnDate?: SortOrder
    iceOffDate?: SortOrder
    mainInflow?: SortOrder
    mainOutflow?: SortOrder
    notes?: SortOrder
  }

  export type WaterBodyPassportSumOrderByAggregateInput = {
    id?: SortOrder
    waterBodyId?: SortOrder
    areaHa?: SortOrder
    overgrowthArea?: SortOrder
    catchmentArea?: SortOrder
    volume?: SortOrder
    shorelineLength?: SortOrder
    altitude?: SortOrder
  }

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type EnumWaterQualityNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.WaterQuality | EnumWaterQualityFieldRefInput<$PrismaModel> | null
    in?: $Enums.WaterQuality[] | ListEnumWaterQualityFieldRefInput<$PrismaModel> | null
    notIn?: $Enums.WaterQuality[] | ListEnumWaterQualityFieldRefInput<$PrismaModel> | null
    not?: NestedEnumWaterQualityNullableFilter<$PrismaModel> | $Enums.WaterQuality | null
  }

  export type MeasurementCountOrderByAggregateInput = {
    id?: SortOrder
    waterBodyId?: SortOrder
    date?: SortOrder
    waterLevel?: SortOrder
    waterTemp?: SortOrder
    airTemp?: SortOrder
    transparency?: SortOrder
    pH?: SortOrder
    dissolvedOxygen?: SortOrder
    quality?: SortOrder
    notes?: SortOrder
  }

  export type MeasurementAvgOrderByAggregateInput = {
    id?: SortOrder
    waterBodyId?: SortOrder
    waterLevel?: SortOrder
    waterTemp?: SortOrder
    airTemp?: SortOrder
    transparency?: SortOrder
    pH?: SortOrder
    dissolvedOxygen?: SortOrder
  }

  export type MeasurementMaxOrderByAggregateInput = {
    id?: SortOrder
    waterBodyId?: SortOrder
    date?: SortOrder
    waterLevel?: SortOrder
    waterTemp?: SortOrder
    airTemp?: SortOrder
    transparency?: SortOrder
    pH?: SortOrder
    dissolvedOxygen?: SortOrder
    quality?: SortOrder
    notes?: SortOrder
  }

  export type MeasurementMinOrderByAggregateInput = {
    id?: SortOrder
    waterBodyId?: SortOrder
    date?: SortOrder
    waterLevel?: SortOrder
    waterTemp?: SortOrder
    airTemp?: SortOrder
    transparency?: SortOrder
    pH?: SortOrder
    dissolvedOxygen?: SortOrder
    quality?: SortOrder
    notes?: SortOrder
  }

  export type MeasurementSumOrderByAggregateInput = {
    id?: SortOrder
    waterBodyId?: SortOrder
    waterLevel?: SortOrder
    waterTemp?: SortOrder
    airTemp?: SortOrder
    transparency?: SortOrder
    pH?: SortOrder
    dissolvedOxygen?: SortOrder
  }

  export type EnumWaterQualityNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.WaterQuality | EnumWaterQualityFieldRefInput<$PrismaModel> | null
    in?: $Enums.WaterQuality[] | ListEnumWaterQualityFieldRefInput<$PrismaModel> | null
    notIn?: $Enums.WaterQuality[] | ListEnumWaterQualityFieldRefInput<$PrismaModel> | null
    not?: NestedEnumWaterQualityNullableWithAggregatesFilter<$PrismaModel> | $Enums.WaterQuality | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedEnumWaterQualityNullableFilter<$PrismaModel>
    _max?: NestedEnumWaterQualityNullableFilter<$PrismaModel>
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type EnumRoleFieldUpdateOperationsInput = {
    set?: $Enums.Role
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type WaterBodyPassportCreateNestedOneWithoutWaterBodyInput = {
    create?: XOR<WaterBodyPassportCreateWithoutWaterBodyInput, WaterBodyPassportUncheckedCreateWithoutWaterBodyInput>
    connectOrCreate?: WaterBodyPassportCreateOrConnectWithoutWaterBodyInput
    connect?: WaterBodyPassportWhereUniqueInput
  }

  export type MeasurementCreateNestedManyWithoutWaterBodyInput = {
    create?: XOR<MeasurementCreateWithoutWaterBodyInput, MeasurementUncheckedCreateWithoutWaterBodyInput> | MeasurementCreateWithoutWaterBodyInput[] | MeasurementUncheckedCreateWithoutWaterBodyInput[]
    connectOrCreate?: MeasurementCreateOrConnectWithoutWaterBodyInput | MeasurementCreateOrConnectWithoutWaterBodyInput[]
    createMany?: MeasurementCreateManyWaterBodyInputEnvelope
    connect?: MeasurementWhereUniqueInput | MeasurementWhereUniqueInput[]
  }

  export type WaterBodyPassportUncheckedCreateNestedOneWithoutWaterBodyInput = {
    create?: XOR<WaterBodyPassportCreateWithoutWaterBodyInput, WaterBodyPassportUncheckedCreateWithoutWaterBodyInput>
    connectOrCreate?: WaterBodyPassportCreateOrConnectWithoutWaterBodyInput
    connect?: WaterBodyPassportWhereUniqueInput
  }

  export type MeasurementUncheckedCreateNestedManyWithoutWaterBodyInput = {
    create?: XOR<MeasurementCreateWithoutWaterBodyInput, MeasurementUncheckedCreateWithoutWaterBodyInput> | MeasurementCreateWithoutWaterBodyInput[] | MeasurementUncheckedCreateWithoutWaterBodyInput[]
    connectOrCreate?: MeasurementCreateOrConnectWithoutWaterBodyInput | MeasurementCreateOrConnectWithoutWaterBodyInput[]
    createMany?: MeasurementCreateManyWaterBodyInputEnvelope
    connect?: MeasurementWhereUniqueInput | MeasurementWhereUniqueInput[]
  }

  export type EnumWaterBodyTypeFieldUpdateOperationsInput = {
    set?: $Enums.WaterBodyType
  }

  export type FloatFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type NullableFloatFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type WaterBodyPassportUpdateOneWithoutWaterBodyNestedInput = {
    create?: XOR<WaterBodyPassportCreateWithoutWaterBodyInput, WaterBodyPassportUncheckedCreateWithoutWaterBodyInput>
    connectOrCreate?: WaterBodyPassportCreateOrConnectWithoutWaterBodyInput
    upsert?: WaterBodyPassportUpsertWithoutWaterBodyInput
    disconnect?: WaterBodyPassportWhereInput | boolean
    delete?: WaterBodyPassportWhereInput | boolean
    connect?: WaterBodyPassportWhereUniqueInput
    update?: XOR<XOR<WaterBodyPassportUpdateToOneWithWhereWithoutWaterBodyInput, WaterBodyPassportUpdateWithoutWaterBodyInput>, WaterBodyPassportUncheckedUpdateWithoutWaterBodyInput>
  }

  export type MeasurementUpdateManyWithoutWaterBodyNestedInput = {
    create?: XOR<MeasurementCreateWithoutWaterBodyInput, MeasurementUncheckedCreateWithoutWaterBodyInput> | MeasurementCreateWithoutWaterBodyInput[] | MeasurementUncheckedCreateWithoutWaterBodyInput[]
    connectOrCreate?: MeasurementCreateOrConnectWithoutWaterBodyInput | MeasurementCreateOrConnectWithoutWaterBodyInput[]
    upsert?: MeasurementUpsertWithWhereUniqueWithoutWaterBodyInput | MeasurementUpsertWithWhereUniqueWithoutWaterBodyInput[]
    createMany?: MeasurementCreateManyWaterBodyInputEnvelope
    set?: MeasurementWhereUniqueInput | MeasurementWhereUniqueInput[]
    disconnect?: MeasurementWhereUniqueInput | MeasurementWhereUniqueInput[]
    delete?: MeasurementWhereUniqueInput | MeasurementWhereUniqueInput[]
    connect?: MeasurementWhereUniqueInput | MeasurementWhereUniqueInput[]
    update?: MeasurementUpdateWithWhereUniqueWithoutWaterBodyInput | MeasurementUpdateWithWhereUniqueWithoutWaterBodyInput[]
    updateMany?: MeasurementUpdateManyWithWhereWithoutWaterBodyInput | MeasurementUpdateManyWithWhereWithoutWaterBodyInput[]
    deleteMany?: MeasurementScalarWhereInput | MeasurementScalarWhereInput[]
  }

  export type WaterBodyPassportUncheckedUpdateOneWithoutWaterBodyNestedInput = {
    create?: XOR<WaterBodyPassportCreateWithoutWaterBodyInput, WaterBodyPassportUncheckedCreateWithoutWaterBodyInput>
    connectOrCreate?: WaterBodyPassportCreateOrConnectWithoutWaterBodyInput
    upsert?: WaterBodyPassportUpsertWithoutWaterBodyInput
    disconnect?: WaterBodyPassportWhereInput | boolean
    delete?: WaterBodyPassportWhereInput | boolean
    connect?: WaterBodyPassportWhereUniqueInput
    update?: XOR<XOR<WaterBodyPassportUpdateToOneWithWhereWithoutWaterBodyInput, WaterBodyPassportUpdateWithoutWaterBodyInput>, WaterBodyPassportUncheckedUpdateWithoutWaterBodyInput>
  }

  export type MeasurementUncheckedUpdateManyWithoutWaterBodyNestedInput = {
    create?: XOR<MeasurementCreateWithoutWaterBodyInput, MeasurementUncheckedCreateWithoutWaterBodyInput> | MeasurementCreateWithoutWaterBodyInput[] | MeasurementUncheckedCreateWithoutWaterBodyInput[]
    connectOrCreate?: MeasurementCreateOrConnectWithoutWaterBodyInput | MeasurementCreateOrConnectWithoutWaterBodyInput[]
    upsert?: MeasurementUpsertWithWhereUniqueWithoutWaterBodyInput | MeasurementUpsertWithWhereUniqueWithoutWaterBodyInput[]
    createMany?: MeasurementCreateManyWaterBodyInputEnvelope
    set?: MeasurementWhereUniqueInput | MeasurementWhereUniqueInput[]
    disconnect?: MeasurementWhereUniqueInput | MeasurementWhereUniqueInput[]
    delete?: MeasurementWhereUniqueInput | MeasurementWhereUniqueInput[]
    connect?: MeasurementWhereUniqueInput | MeasurementWhereUniqueInput[]
    update?: MeasurementUpdateWithWhereUniqueWithoutWaterBodyInput | MeasurementUpdateWithWhereUniqueWithoutWaterBodyInput[]
    updateMany?: MeasurementUpdateManyWithWhereWithoutWaterBodyInput | MeasurementUpdateManyWithWhereWithoutWaterBodyInput[]
    deleteMany?: MeasurementScalarWhereInput | MeasurementScalarWhereInput[]
  }

  export type WaterBodyCreateNestedOneWithoutPassportInput = {
    create?: XOR<WaterBodyCreateWithoutPassportInput, WaterBodyUncheckedCreateWithoutPassportInput>
    connectOrCreate?: WaterBodyCreateOrConnectWithoutPassportInput
    connect?: WaterBodyWhereUniqueInput
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type WaterBodyUpdateOneRequiredWithoutPassportNestedInput = {
    create?: XOR<WaterBodyCreateWithoutPassportInput, WaterBodyUncheckedCreateWithoutPassportInput>
    connectOrCreate?: WaterBodyCreateOrConnectWithoutPassportInput
    upsert?: WaterBodyUpsertWithoutPassportInput
    connect?: WaterBodyWhereUniqueInput
    update?: XOR<XOR<WaterBodyUpdateToOneWithWhereWithoutPassportInput, WaterBodyUpdateWithoutPassportInput>, WaterBodyUncheckedUpdateWithoutPassportInput>
  }

  export type WaterBodyCreateNestedOneWithoutMeasurementsInput = {
    create?: XOR<WaterBodyCreateWithoutMeasurementsInput, WaterBodyUncheckedCreateWithoutMeasurementsInput>
    connectOrCreate?: WaterBodyCreateOrConnectWithoutMeasurementsInput
    connect?: WaterBodyWhereUniqueInput
  }

  export type NullableEnumWaterQualityFieldUpdateOperationsInput = {
    set?: $Enums.WaterQuality | null
  }

  export type WaterBodyUpdateOneRequiredWithoutMeasurementsNestedInput = {
    create?: XOR<WaterBodyCreateWithoutMeasurementsInput, WaterBodyUncheckedCreateWithoutMeasurementsInput>
    connectOrCreate?: WaterBodyCreateOrConnectWithoutMeasurementsInput
    upsert?: WaterBodyUpsertWithoutMeasurementsInput
    connect?: WaterBodyWhereUniqueInput
    update?: XOR<XOR<WaterBodyUpdateToOneWithWhereWithoutMeasurementsInput, WaterBodyUpdateWithoutMeasurementsInput>, WaterBodyUncheckedUpdateWithoutMeasurementsInput>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedEnumRoleFilter<$PrismaModel = never> = {
    equals?: $Enums.Role | EnumRoleFieldRefInput<$PrismaModel>
    in?: $Enums.Role[] | ListEnumRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.Role[] | ListEnumRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumRoleFilter<$PrismaModel> | $Enums.Role
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedEnumRoleWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.Role | EnumRoleFieldRefInput<$PrismaModel>
    in?: $Enums.Role[] | ListEnumRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.Role[] | ListEnumRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumRoleWithAggregatesFilter<$PrismaModel> | $Enums.Role
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumRoleFilter<$PrismaModel>
    _max?: NestedEnumRoleFilter<$PrismaModel>
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedEnumWaterBodyTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.WaterBodyType | EnumWaterBodyTypeFieldRefInput<$PrismaModel>
    in?: $Enums.WaterBodyType[] | ListEnumWaterBodyTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.WaterBodyType[] | ListEnumWaterBodyTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumWaterBodyTypeFilter<$PrismaModel> | $Enums.WaterBodyType
  }

  export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type NestedEnumWaterBodyTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.WaterBodyType | EnumWaterBodyTypeFieldRefInput<$PrismaModel>
    in?: $Enums.WaterBodyType[] | ListEnumWaterBodyTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.WaterBodyType[] | ListEnumWaterBodyTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumWaterBodyTypeWithAggregatesFilter<$PrismaModel> | $Enums.WaterBodyType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumWaterBodyTypeFilter<$PrismaModel>
    _max?: NestedEnumWaterBodyTypeFilter<$PrismaModel>
  }

  export type NestedFloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedFloatFilter<$PrismaModel>
    _min?: NestedFloatFilter<$PrismaModel>
    _max?: NestedFloatFilter<$PrismaModel>
  }

  export type NestedFloatNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedFloatNullableFilter<$PrismaModel>
    _min?: NestedFloatNullableFilter<$PrismaModel>
    _max?: NestedFloatNullableFilter<$PrismaModel>
  }

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type NestedEnumWaterQualityNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.WaterQuality | EnumWaterQualityFieldRefInput<$PrismaModel> | null
    in?: $Enums.WaterQuality[] | ListEnumWaterQualityFieldRefInput<$PrismaModel> | null
    notIn?: $Enums.WaterQuality[] | ListEnumWaterQualityFieldRefInput<$PrismaModel> | null
    not?: NestedEnumWaterQualityNullableFilter<$PrismaModel> | $Enums.WaterQuality | null
  }

  export type NestedEnumWaterQualityNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.WaterQuality | EnumWaterQualityFieldRefInput<$PrismaModel> | null
    in?: $Enums.WaterQuality[] | ListEnumWaterQualityFieldRefInput<$PrismaModel> | null
    notIn?: $Enums.WaterQuality[] | ListEnumWaterQualityFieldRefInput<$PrismaModel> | null
    not?: NestedEnumWaterQualityNullableWithAggregatesFilter<$PrismaModel> | $Enums.WaterQuality | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedEnumWaterQualityNullableFilter<$PrismaModel>
    _max?: NestedEnumWaterQualityNullableFilter<$PrismaModel>
  }

  export type WaterBodyPassportCreateWithoutWaterBodyInput = {
    areaHa?: number | null
    overgrowthArea?: number | null
    catchmentArea?: number | null
    volume?: number | null
    shorelineLength?: number | null
    altitude?: number | null
    iceOnDate?: Date | string | null
    iceOffDate?: Date | string | null
    mainInflow?: string | null
    mainOutflow?: string | null
    notes?: string | null
  }

  export type WaterBodyPassportUncheckedCreateWithoutWaterBodyInput = {
    id?: number
    areaHa?: number | null
    overgrowthArea?: number | null
    catchmentArea?: number | null
    volume?: number | null
    shorelineLength?: number | null
    altitude?: number | null
    iceOnDate?: Date | string | null
    iceOffDate?: Date | string | null
    mainInflow?: string | null
    mainOutflow?: string | null
    notes?: string | null
  }

  export type WaterBodyPassportCreateOrConnectWithoutWaterBodyInput = {
    where: WaterBodyPassportWhereUniqueInput
    create: XOR<WaterBodyPassportCreateWithoutWaterBodyInput, WaterBodyPassportUncheckedCreateWithoutWaterBodyInput>
  }

  export type MeasurementCreateWithoutWaterBodyInput = {
    date?: Date | string
    waterLevel?: number | null
    waterTemp?: number | null
    airTemp?: number | null
    transparency?: number | null
    pH?: number | null
    dissolvedOxygen?: number | null
    quality?: $Enums.WaterQuality | null
    notes?: string | null
  }

  export type MeasurementUncheckedCreateWithoutWaterBodyInput = {
    id?: number
    date?: Date | string
    waterLevel?: number | null
    waterTemp?: number | null
    airTemp?: number | null
    transparency?: number | null
    pH?: number | null
    dissolvedOxygen?: number | null
    quality?: $Enums.WaterQuality | null
    notes?: string | null
  }

  export type MeasurementCreateOrConnectWithoutWaterBodyInput = {
    where: MeasurementWhereUniqueInput
    create: XOR<MeasurementCreateWithoutWaterBodyInput, MeasurementUncheckedCreateWithoutWaterBodyInput>
  }

  export type MeasurementCreateManyWaterBodyInputEnvelope = {
    data: MeasurementCreateManyWaterBodyInput | MeasurementCreateManyWaterBodyInput[]
    skipDuplicates?: boolean
  }

  export type WaterBodyPassportUpsertWithoutWaterBodyInput = {
    update: XOR<WaterBodyPassportUpdateWithoutWaterBodyInput, WaterBodyPassportUncheckedUpdateWithoutWaterBodyInput>
    create: XOR<WaterBodyPassportCreateWithoutWaterBodyInput, WaterBodyPassportUncheckedCreateWithoutWaterBodyInput>
    where?: WaterBodyPassportWhereInput
  }

  export type WaterBodyPassportUpdateToOneWithWhereWithoutWaterBodyInput = {
    where?: WaterBodyPassportWhereInput
    data: XOR<WaterBodyPassportUpdateWithoutWaterBodyInput, WaterBodyPassportUncheckedUpdateWithoutWaterBodyInput>
  }

  export type WaterBodyPassportUpdateWithoutWaterBodyInput = {
    areaHa?: NullableFloatFieldUpdateOperationsInput | number | null
    overgrowthArea?: NullableFloatFieldUpdateOperationsInput | number | null
    catchmentArea?: NullableFloatFieldUpdateOperationsInput | number | null
    volume?: NullableFloatFieldUpdateOperationsInput | number | null
    shorelineLength?: NullableFloatFieldUpdateOperationsInput | number | null
    altitude?: NullableFloatFieldUpdateOperationsInput | number | null
    iceOnDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    iceOffDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    mainInflow?: NullableStringFieldUpdateOperationsInput | string | null
    mainOutflow?: NullableStringFieldUpdateOperationsInput | string | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type WaterBodyPassportUncheckedUpdateWithoutWaterBodyInput = {
    id?: IntFieldUpdateOperationsInput | number
    areaHa?: NullableFloatFieldUpdateOperationsInput | number | null
    overgrowthArea?: NullableFloatFieldUpdateOperationsInput | number | null
    catchmentArea?: NullableFloatFieldUpdateOperationsInput | number | null
    volume?: NullableFloatFieldUpdateOperationsInput | number | null
    shorelineLength?: NullableFloatFieldUpdateOperationsInput | number | null
    altitude?: NullableFloatFieldUpdateOperationsInput | number | null
    iceOnDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    iceOffDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    mainInflow?: NullableStringFieldUpdateOperationsInput | string | null
    mainOutflow?: NullableStringFieldUpdateOperationsInput | string | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type MeasurementUpsertWithWhereUniqueWithoutWaterBodyInput = {
    where: MeasurementWhereUniqueInput
    update: XOR<MeasurementUpdateWithoutWaterBodyInput, MeasurementUncheckedUpdateWithoutWaterBodyInput>
    create: XOR<MeasurementCreateWithoutWaterBodyInput, MeasurementUncheckedCreateWithoutWaterBodyInput>
  }

  export type MeasurementUpdateWithWhereUniqueWithoutWaterBodyInput = {
    where: MeasurementWhereUniqueInput
    data: XOR<MeasurementUpdateWithoutWaterBodyInput, MeasurementUncheckedUpdateWithoutWaterBodyInput>
  }

  export type MeasurementUpdateManyWithWhereWithoutWaterBodyInput = {
    where: MeasurementScalarWhereInput
    data: XOR<MeasurementUpdateManyMutationInput, MeasurementUncheckedUpdateManyWithoutWaterBodyInput>
  }

  export type MeasurementScalarWhereInput = {
    AND?: MeasurementScalarWhereInput | MeasurementScalarWhereInput[]
    OR?: MeasurementScalarWhereInput[]
    NOT?: MeasurementScalarWhereInput | MeasurementScalarWhereInput[]
    id?: IntFilter<"Measurement"> | number
    waterBodyId?: IntFilter<"Measurement"> | number
    date?: DateTimeFilter<"Measurement"> | Date | string
    waterLevel?: FloatNullableFilter<"Measurement"> | number | null
    waterTemp?: FloatNullableFilter<"Measurement"> | number | null
    airTemp?: FloatNullableFilter<"Measurement"> | number | null
    transparency?: FloatNullableFilter<"Measurement"> | number | null
    pH?: FloatNullableFilter<"Measurement"> | number | null
    dissolvedOxygen?: FloatNullableFilter<"Measurement"> | number | null
    quality?: EnumWaterQualityNullableFilter<"Measurement"> | $Enums.WaterQuality | null
    notes?: StringNullableFilter<"Measurement"> | string | null
  }

  export type WaterBodyCreateWithoutPassportInput = {
    name: string
    type: $Enums.WaterBodyType
    latitude: number
    longitude: number
    area?: number | null
    depth?: number | null
    district?: string | null
    locationDesc?: string | null
    region?: string
    description?: string | null
    imageUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    measurements?: MeasurementCreateNestedManyWithoutWaterBodyInput
  }

  export type WaterBodyUncheckedCreateWithoutPassportInput = {
    id?: number
    name: string
    type: $Enums.WaterBodyType
    latitude: number
    longitude: number
    area?: number | null
    depth?: number | null
    district?: string | null
    locationDesc?: string | null
    region?: string
    description?: string | null
    imageUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    measurements?: MeasurementUncheckedCreateNestedManyWithoutWaterBodyInput
  }

  export type WaterBodyCreateOrConnectWithoutPassportInput = {
    where: WaterBodyWhereUniqueInput
    create: XOR<WaterBodyCreateWithoutPassportInput, WaterBodyUncheckedCreateWithoutPassportInput>
  }

  export type WaterBodyUpsertWithoutPassportInput = {
    update: XOR<WaterBodyUpdateWithoutPassportInput, WaterBodyUncheckedUpdateWithoutPassportInput>
    create: XOR<WaterBodyCreateWithoutPassportInput, WaterBodyUncheckedCreateWithoutPassportInput>
    where?: WaterBodyWhereInput
  }

  export type WaterBodyUpdateToOneWithWhereWithoutPassportInput = {
    where?: WaterBodyWhereInput
    data: XOR<WaterBodyUpdateWithoutPassportInput, WaterBodyUncheckedUpdateWithoutPassportInput>
  }

  export type WaterBodyUpdateWithoutPassportInput = {
    name?: StringFieldUpdateOperationsInput | string
    type?: EnumWaterBodyTypeFieldUpdateOperationsInput | $Enums.WaterBodyType
    latitude?: FloatFieldUpdateOperationsInput | number
    longitude?: FloatFieldUpdateOperationsInput | number
    area?: NullableFloatFieldUpdateOperationsInput | number | null
    depth?: NullableFloatFieldUpdateOperationsInput | number | null
    district?: NullableStringFieldUpdateOperationsInput | string | null
    locationDesc?: NullableStringFieldUpdateOperationsInput | string | null
    region?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    imageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    measurements?: MeasurementUpdateManyWithoutWaterBodyNestedInput
  }

  export type WaterBodyUncheckedUpdateWithoutPassportInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    type?: EnumWaterBodyTypeFieldUpdateOperationsInput | $Enums.WaterBodyType
    latitude?: FloatFieldUpdateOperationsInput | number
    longitude?: FloatFieldUpdateOperationsInput | number
    area?: NullableFloatFieldUpdateOperationsInput | number | null
    depth?: NullableFloatFieldUpdateOperationsInput | number | null
    district?: NullableStringFieldUpdateOperationsInput | string | null
    locationDesc?: NullableStringFieldUpdateOperationsInput | string | null
    region?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    imageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    measurements?: MeasurementUncheckedUpdateManyWithoutWaterBodyNestedInput
  }

  export type WaterBodyCreateWithoutMeasurementsInput = {
    name: string
    type: $Enums.WaterBodyType
    latitude: number
    longitude: number
    area?: number | null
    depth?: number | null
    district?: string | null
    locationDesc?: string | null
    region?: string
    description?: string | null
    imageUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    passport?: WaterBodyPassportCreateNestedOneWithoutWaterBodyInput
  }

  export type WaterBodyUncheckedCreateWithoutMeasurementsInput = {
    id?: number
    name: string
    type: $Enums.WaterBodyType
    latitude: number
    longitude: number
    area?: number | null
    depth?: number | null
    district?: string | null
    locationDesc?: string | null
    region?: string
    description?: string | null
    imageUrl?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    passport?: WaterBodyPassportUncheckedCreateNestedOneWithoutWaterBodyInput
  }

  export type WaterBodyCreateOrConnectWithoutMeasurementsInput = {
    where: WaterBodyWhereUniqueInput
    create: XOR<WaterBodyCreateWithoutMeasurementsInput, WaterBodyUncheckedCreateWithoutMeasurementsInput>
  }

  export type WaterBodyUpsertWithoutMeasurementsInput = {
    update: XOR<WaterBodyUpdateWithoutMeasurementsInput, WaterBodyUncheckedUpdateWithoutMeasurementsInput>
    create: XOR<WaterBodyCreateWithoutMeasurementsInput, WaterBodyUncheckedCreateWithoutMeasurementsInput>
    where?: WaterBodyWhereInput
  }

  export type WaterBodyUpdateToOneWithWhereWithoutMeasurementsInput = {
    where?: WaterBodyWhereInput
    data: XOR<WaterBodyUpdateWithoutMeasurementsInput, WaterBodyUncheckedUpdateWithoutMeasurementsInput>
  }

  export type WaterBodyUpdateWithoutMeasurementsInput = {
    name?: StringFieldUpdateOperationsInput | string
    type?: EnumWaterBodyTypeFieldUpdateOperationsInput | $Enums.WaterBodyType
    latitude?: FloatFieldUpdateOperationsInput | number
    longitude?: FloatFieldUpdateOperationsInput | number
    area?: NullableFloatFieldUpdateOperationsInput | number | null
    depth?: NullableFloatFieldUpdateOperationsInput | number | null
    district?: NullableStringFieldUpdateOperationsInput | string | null
    locationDesc?: NullableStringFieldUpdateOperationsInput | string | null
    region?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    imageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    passport?: WaterBodyPassportUpdateOneWithoutWaterBodyNestedInput
  }

  export type WaterBodyUncheckedUpdateWithoutMeasurementsInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    type?: EnumWaterBodyTypeFieldUpdateOperationsInput | $Enums.WaterBodyType
    latitude?: FloatFieldUpdateOperationsInput | number
    longitude?: FloatFieldUpdateOperationsInput | number
    area?: NullableFloatFieldUpdateOperationsInput | number | null
    depth?: NullableFloatFieldUpdateOperationsInput | number | null
    district?: NullableStringFieldUpdateOperationsInput | string | null
    locationDesc?: NullableStringFieldUpdateOperationsInput | string | null
    region?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    imageUrl?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    passport?: WaterBodyPassportUncheckedUpdateOneWithoutWaterBodyNestedInput
  }

  export type MeasurementCreateManyWaterBodyInput = {
    id?: number
    date?: Date | string
    waterLevel?: number | null
    waterTemp?: number | null
    airTemp?: number | null
    transparency?: number | null
    pH?: number | null
    dissolvedOxygen?: number | null
    quality?: $Enums.WaterQuality | null
    notes?: string | null
  }

  export type MeasurementUpdateWithoutWaterBodyInput = {
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    waterLevel?: NullableFloatFieldUpdateOperationsInput | number | null
    waterTemp?: NullableFloatFieldUpdateOperationsInput | number | null
    airTemp?: NullableFloatFieldUpdateOperationsInput | number | null
    transparency?: NullableFloatFieldUpdateOperationsInput | number | null
    pH?: NullableFloatFieldUpdateOperationsInput | number | null
    dissolvedOxygen?: NullableFloatFieldUpdateOperationsInput | number | null
    quality?: NullableEnumWaterQualityFieldUpdateOperationsInput | $Enums.WaterQuality | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type MeasurementUncheckedUpdateWithoutWaterBodyInput = {
    id?: IntFieldUpdateOperationsInput | number
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    waterLevel?: NullableFloatFieldUpdateOperationsInput | number | null
    waterTemp?: NullableFloatFieldUpdateOperationsInput | number | null
    airTemp?: NullableFloatFieldUpdateOperationsInput | number | null
    transparency?: NullableFloatFieldUpdateOperationsInput | number | null
    pH?: NullableFloatFieldUpdateOperationsInput | number | null
    dissolvedOxygen?: NullableFloatFieldUpdateOperationsInput | number | null
    quality?: NullableEnumWaterQualityFieldUpdateOperationsInput | $Enums.WaterQuality | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type MeasurementUncheckedUpdateManyWithoutWaterBodyInput = {
    id?: IntFieldUpdateOperationsInput | number
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    waterLevel?: NullableFloatFieldUpdateOperationsInput | number | null
    waterTemp?: NullableFloatFieldUpdateOperationsInput | number | null
    airTemp?: NullableFloatFieldUpdateOperationsInput | number | null
    transparency?: NullableFloatFieldUpdateOperationsInput | number | null
    pH?: NullableFloatFieldUpdateOperationsInput | number | null
    dissolvedOxygen?: NullableFloatFieldUpdateOperationsInput | number | null
    quality?: NullableEnumWaterQualityFieldUpdateOperationsInput | $Enums.WaterQuality | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}