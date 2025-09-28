import z, { RefinementCtx, ZodError } from "zod";

describe('zod', () => {
  it('should support validation', async () => {
    const schema = z.string().min(3).max(100);

    const request = "Yono";

    const result = schema.parse(request);

    expect(result).toBe(request);
  });

  it('should support validate primitive data type', () => {
    const usernameSchema = z.email();
    const isAdminSchema = z.boolean();
    const priceSchema = z.number().min(1000).max(1000000);

    const username = usernameSchema.parse("yono@example.com");
    console.info(username);

    const isAdmin = isAdminSchema.parse(true);
    console.info(isAdmin);

    const price = priceSchema.parse(100000);
    console.info(price);
  });

  it('should support data conversion', () => {
    const usernameSchema = z.coerce.string().min(3).max(20);
    const isAdminSchema = z.coerce.boolean();
    const priceSchema = z.coerce.number().min(1000).max(1000000);

    const username = usernameSchema.safeParse(12345);
    console.info(username);

    const isAdmin = isAdminSchema.safeParse("true");
    console.info(isAdmin);

    const price = priceSchema.safeParse("100000");
    console.info(price);
  });
  
  it('should support date validation', () => {
    const birthSchema = z.coerce.date().min(new Date(1980, 0, 1)).max(new Date(2025, 0, 1));

    const birthDate = birthSchema.safeParse("1980-01-01");
    console.info(birthDate);
    
    const birthDate2 = birthSchema.safeParse(new Date(1990, 1, 1));
    console.info(birthDate2);
  });

  it('should return zod error if invalid', () => {
    const schema = z.email().min(3).max(100);

    try {
      schema.parse("ek");
    } catch (error) {
      if (error instanceof ZodError) {
        console.info(error.issues);
      }
    }
  });
  
  it('should return zod error if invalid without exceptions', () => {
    const schema = z.email().min(3).max(100);

    const result = schema.safeParse("ek");

    if(result.success) {
      console.info(result.data)
    } else {
      console.info(result.error)
    }
  });
  
  it('should support object validation', () => {
    const loginSchema = z.object({
      username: z.email(),
      password: z.string().min(6).max(20)
    });

    const request = {
      username: "yono@test.com",
      password: "123456",
      ignore: "ignore"
    }

    const result = loginSchema.parse(request);

    console.info(result);
  });

  it('should can validated nested object', () => {
    const createUserSchema = z.object({
      id: z.string().max(100),
      name: z.string().max(100),
      address: z.object({
        street: z.string().max(100),
        city: z.string().max(100),
        zip: z.string().max(10),
        country: z.string().max(100),
      })
    });

    const request = {
      id: "123",
      name: "Yono",
      address: {
        street: "Mangga",
        city: "sby",
        zip: "21345",
        country: "indo",
      }
    }

    const result = createUserSchema.parse(request);

    console.info(result);
  });
  
  it('should can validate array', () => {
    const schema = z.array(z.email()).min(1).max(10);

    const request: Array<string> = ["yono@gmail.com", "dono@gmail.com"];

    const result = schema.parse(request);

    console.info(result);
  });
  
  it('should can validate set', () => {
    const schema = z.set(z.email()).min(1).max(10);

    const request: Set<string> = new Set(["yono@gmail.com", "dono@gmail.com"]);

    const result = schema.parse(request);

    console.info(result);
  });
  
  it('should can validate map', () => {
    const schema = z.map(z.string(), z.email());

    const request: Map<string, string> = new Map([
      ['Yono', 'yono@example.com'],
      ['Dono', 'dono@example.com'],
    ]);

    const result = schema.parse(request);

    console.info(result);
  });
  
  it('should support custom validation message', () => {
    const loginSchema = z.object({
      username: z.email('username must be email').min(3, 'username min 3 characters').max(100, 'username max 100 characters'),
      password: z.string().min(6, 'password min 6 characters').max(20, 'password max 20 characters')
    });

    const request = {
      username: "yono",
      password: "123",
    };

    try {
      loginSchema.parse(request);
    } catch (error) {
      if (error instanceof ZodError) {
        const errors = error.issues.map(issue => ({
          field: issue.path.join('.'),
          message: issue.message
        }));
        console.info(errors);
      }
    }
  });
  
  it('should support optional validation', () => {
    const registrationSchema = z.object({
      username: z.email().min(3).max(100),
      password: z.string().min(6).max(20),
      firstName: z.string().max(100),
      lastName: z.string().max(100).optional(),
    });

    const request = {
      username: "yono@example.com",
      password: "123456",
      firstName: "Yono",
    };

    const result = registrationSchema.parse(request);

    console.info(result);
  });
  
  it('should support transform', () => {
    const schema = z.string().transform((val) => val.trim().toLowerCase());

    const result = schema.parse("  Yono  ");

    console.info(result);
  });

  it('should support custom validation', () => {
    const loginSchema = z.object({
      username: z.email().transform((data, ctx: RefinementCtx) => {
        if (data !== data.toLowerCase()) {
          ctx.addIssue({
            code: `custom`,
            message: 'username must be lowercase'
          });
          return z.NEVER;
        } else {
          return data;
        }
      }),
      password: z.string().min(6).max(20)
    });

    const request = {
      username: "Yono@example.com",
      password: "123456",
    };

    try {
      loginSchema.parse(request);
    } catch (error) {
      if (error instanceof ZodError) {
        // const errors = error.issues.map(issue => ({
        //   field: issue.path.join('.'),
        //   message: issue.message
        // }));
        console.info(error);
      }
    }

  });
  
});