export type FeelingId =
  | 'happy'
  | 'surprised'
  | 'angry'
  | 'fearful'
  | 'sad'
  | 'bad'
  | 'disgusted';

export type FeelingFilter = FeelingId | 'all';

export type RangeId = '7' | '30' | '90' | 'all';

export interface Option<Id extends string> {
  id: Id;
  label: string;
}

export interface Feeling extends Option<FeelingId> {
  emoji: string;
  bg: string;
  stroke: string;
}

export interface FeelingCount extends Feeling {
  count: number;
  /** From 0 to 1 */
  share: number;
}

export interface Mood {
  name: string;
  secondary: string;
  type: FeelingId | 'afraid';
  level: number;
  emoji: string;
}

/** A saved mood, as the API returns it. */
export interface Post {
  _id: string;
  userId: string;
  createdAt: string;
  name: string;
  emoji: string;
  secondary?: string;
  type?: string;
  /** The database stores this as text, unlike `Mood.level`. */
  level?: string;
  intensity?: number | null;
  note?: string;
  tags: string[];
}

export type PostChanges = Partial<Pick<Post, 'intensity' | 'note' | 'tags'>>;

export interface User {
  id: string;
  email: string;
}

export interface Credentials {
  email: string;
  password: string;
}

export interface Registration extends Credentials {
  confirmPassword: string;
}

export interface IntensityPoint {
  index: number;
  date: Date;
  value: number;
  count: number;
}

export interface IntensitySeries {
  points: IntensityPoint[];
  slots: Date[];
  isWeekly: boolean;
}
