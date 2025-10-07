import useSWR from 'swr';
import { GITHUB_API } from '../constants/API';
import { useSearchParams } from 'react-router';
import fetcher from '~/utils/fetcher';



export interface Users {
  total_count: number
  incomplete_results: boolean
  items: User[]
}

export interface User {
  login: string
  id: number
  node_id: string
  avatar_url: string
  gravatar_id: string
  url: string
  html_url: string
  followers_url: string
  following_url: string
  gists_url: string
  starred_url: string
  subscriptions_url: string
  organizations_url: string
  repos_url: string
  events_url: string
  received_events_url: string
  type: string
  user_view_type: string
  site_admin: boolean
  score: number
}



export function useUser() {
    const [params, _] = useSearchParams();
  const search = params.get("search");

  const { data, error, isLoading } = useSWR(
    search ? `${GITHUB_API}/search/users?q=${search}` : null,
    fetcher,
    {
      shouldRetryOnError: false
    }
  );

  return {
    data: data as Users,
    error,
    isLoading,
  };
}
