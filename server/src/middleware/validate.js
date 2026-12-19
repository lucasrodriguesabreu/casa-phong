import { ZodError } from 'zod';

export function validate(schema) {
  return (req, res, next) => {
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(422).json({
        error: 'Dados inválidos',
        fields: fieldErrors(parsed.error),
      });
    }
    req.body = parsed.data;
    next();
  };
}

function fieldErrors(error) {
  const fields = {};
  for (const issue of error.issues) {
    const key = issue.path[0] ?? '_';
    fields[key] ??= issue.message;
  }
  return fields;
}

export function errorHandler(err, req, res, next) {
  if (err instanceof ZodError) {
    return res.status(422).json({ error: 'Dados inválidos', fields: fieldErrors(err) });
  }
  if (err?.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'JSON inválido' });
  }
  console.error(err);
  res.status(500).json({ error: 'Erro interno do servidor' });
}
