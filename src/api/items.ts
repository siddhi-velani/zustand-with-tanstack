import type { Item } from '../types';

const API_URL = 'https://jsonplaceholder.typicode.com/todos';

type TodoResponse = {
  id: number;
  title: string;
};

function parseTodo(value: unknown): TodoResponse {
  if (
    typeof value !== 'object' ||
    value === null ||
    !('id' in value) ||
    typeof value.id !== 'number' ||
    !('title' in value) ||
    typeof value.title !== 'string'
  ) {
    throw new Error('The items API returned an invalid response.');
  }

  return { id: value.id, title: value.title };
}

async function readResponse(response: Response): Promise<unknown> {
  if (!response.ok) {
    throw new Error(`The items API request failed (${response.status}).`);
  }

  return response.json();
}

function toItem(todo: TodoResponse, id = String(todo.id)): Item {
  return { id, name: todo.title };
}

export async function fetchItems(signal: AbortSignal): Promise<Item[]> {
  const response = await fetch(`${API_URL}?_limit=10`, { signal });
  const data: unknown = await readResponse(response);

  if (!Array.isArray(data)) {
    throw new Error('The items API returned an invalid list.');
  }

  return data.map((todo: unknown) => toItem(parseTodo(todo)));
}
