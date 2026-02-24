export interface RequestData {
	title: string;
	content: string;
	due_on: string;
	type: string;
	projectId: string;
	subId: string;
	assignee_ids?: Array<number>;
}

export interface BasecampCardData {
	title: string;
	content: string;
	due_on: string;
	assignee_ids?: Array<number>;
}

export interface BasecampListData {
	content: string;
	description: string;
	due_on: string;
	assignee_ids?: Array<number>;
}

export interface BasecampTask {
  id: string;
  status: string;
  visible_to_clients: boolean;
  created_at: Date;
  updated_at: string;
  title: string;
  inherits_status: boolean;
  type: string;
  url: string;
  app_url: string;
  bookmark_url: string;
  subscription_url: string;
  comments_count: number;
  comments_url: string;
  position: number;
  description: string;
  completed: boolean;
  content: string;
  starts_on: Date;
  due_on: Date;
  assignees: Array<number>;
  completion_subscribers: Array<number>;
  completion_url: string;
};

export interface RequestCardUpdate {
  title?: string;
  content?: string;
  due_on?: string;
  type: string;
  projectId: string;
  cardID: string;
  assignee_ids?: Array<number>;
};

export interface BasecampCardUpdate {
  title?: string;
  content?: string;
  due_on?: string;
  assignee_ids?: Array<number>;
};

export interface BasecampListUpdate {
  content?: string;
  description?: string;
  due_on?: string;
  assignee_ids?: Array<number>;
};