interface Header {
  accept: string;
}

interface Datatype {
  string: string;
  number: string;
}

interface Value {
  token: string,
   credentials: {
    name: string,
    password: string,
  },
}

interface Regexp {
 stringValue: RegExp;
 dateFormat: RegExp;
}

export const header: Header = {
  accept: 'application/json',
};

export const dataType: Datatype = {
  string: 'string',
  number: 'number',
};

export const value: Value = {
  token: 'token',
  credentials: {
    name: 'admin',
    password: 'password123',
  },
};

export const regexp: Regexp = {
  stringValue: /^[A-ZА-ЯЁ][a-zа-яё]*$/,
  dateFormat: /^\d{4}-\d{2}-\d{2}$/,
};
