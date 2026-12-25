// lovable-skill: expo-backend-api@14. Generated from src/routes/api/public/ by `bun run gen:api`; do not edit.
import { api, setTokenProvider } from "./lovable-api";
import { getAccessToken } from "./api-auth";

export { ApiError } from "./lovable-api";

setTokenProvider(getAccessToken);

export interface DeleteAccountDataOutput {
  ok: boolean;
}
/** Removes everything the signed-in caller's account stores. */
export function deleteAccountData(): Promise<DeleteAccountDataOutput> {
  return api.delete<DeleteAccountDataOutput>(`/api/public/account-data`);
}

export interface GetDepartmentInput {
  faculty: string;
  dept: string;
}
export interface GetDepartmentOutput {
  department: {
    faculty: string;
    facultyTitle: string;
    slug: string;
    name: string;
    lessons: number;
    image: string | null;
  };
  lessons: {
    path: string;
    title: string;
    tier: string;
    tierLabel: string;
  }[];
}
export function getDepartment(input: GetDepartmentInput): Promise<GetDepartmentOutput> {
  return api.get<GetDepartmentOutput>(`/api/public/departments` + "?input=" + encodeURIComponent(JSON.stringify(input)));
}

export interface GetFacultyInput {
  slug: string;
}
export interface GetFacultyOutput {
  faculty: {
    slug: string;
    title: string;
    summary: string;
    departments: number;
    lessons: number;
  };
  departments: {
    faculty: string;
    facultyTitle: string;
    slug: string;
    name: string;
    lessons: number;
    image: string | null;
  }[];
}
export function getFaculty(input: GetFacultyInput): Promise<GetFacultyOutput> {
  const { slug, ...rest } = input;
  return api.get<GetFacultyOutput>(`/api/public/faculties/${encodeURIComponent(String(slug))}` + "?input=" + encodeURIComponent(JSON.stringify(rest)));
}

export interface GetLessonInput {
  path: string;
}
export interface GetLessonOutput {
  path: string;
  title: string;
  faculty: string;
  dept: string;
  deptName: string;
  markdown: string;
  nextPath: string | null;
  nextTitle: string | null;
}
export function getLesson(input: GetLessonInput): Promise<GetLessonOutput> {
  return api.get<GetLessonOutput>(`/api/public/lessons` + "?input=" + encodeURIComponent(JSON.stringify(input)));
}

export interface GetProfileOutput {
  username: string;
  displayName: string;
  bio: string;
}
/** The signed-in caller's own profile text. */
export function getProfile(): Promise<GetProfileOutput> {
  return api.get<GetProfileOutput>(`/api/public/profile`);
}

export interface GetStudyStateOutput {
  state: {
    progress: unknown;
    review: unknown;
    updatedAt: number;
  } | null;
}
/** The signed-in caller's saved progress; state is null when nothing was saved yet. */
export function getStudyState(): Promise<GetStudyStateOutput> {
  return api.get<GetStudyStateOutput>(`/api/public/study-state`);
}

export interface ListFacultiesOutput {
  faculties: {
    slug: string;
    title: string;
    summary: string;
    departments: number;
    lessons: number;
  }[];
}
export function listFaculties(): Promise<ListFacultiesOutput> {
  return api.get<ListFacultiesOutput>(`/api/public/faculties`);
}

export interface SaveProfileInput {
  username: string;
  displayName: string;
  bio: string;
}
export interface SaveProfileOutput {
  username: string;
  displayName: string;
  bio: string;
}
/** Saves the signed-in caller's own profile text. */
export function saveProfile(input: SaveProfileInput): Promise<SaveProfileOutput> {
  return api.put<SaveProfileOutput>(`/api/public/profile`, input);
}

export interface SaveStudyStateInput {
  progress: unknown;
  review: unknown;
}
export interface SaveStudyStateOutput {
  updatedAt: number;
}
/** Replaces the signed-in caller's saved progress. */
export function saveStudyState(input: SaveStudyStateInput): Promise<SaveStudyStateOutput> {
  return api.put<SaveStudyStateOutput>(`/api/public/study-state`, input);
}

export interface SearchDepartmentsInput {
  q: string;
}
export interface SearchDepartmentsOutput {
  departments: {
    faculty: string;
    facultyTitle: string;
    slug: string;
    name: string;
    lessons: number;
    image: string | null;
  }[];
}
export function searchDepartments(input: SearchDepartmentsInput): Promise<SearchDepartmentsOutput> {
  return api.get<SearchDepartmentsOutput>(`/api/public/department-search` + "?input=" + encodeURIComponent(JSON.stringify(input)));
}
