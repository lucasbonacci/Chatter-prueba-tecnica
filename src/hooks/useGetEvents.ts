import { useInfiniteQuery } from "@tanstack/react-query";
import ChatService from "../api/domain/chat/chat.service";
import { DEFAULT_LIMIT } from "../constants/pagination";

const chatService = new ChatService();

export const useGetEvents = () => {
  return useInfiniteQuery({
    queryKey: ["chatEvents"],
    queryFn: ({ pageParam = 0 }) =>
      chatService.getEvents(DEFAULT_LIMIT, pageParam as number),
    initialPageParam: 0,
    getNextPageParam: (lastPage: any) => {
      const pagination = lastPage.pagination || lastPage;
      const { hasMore, offset, limit } = pagination;
      return hasMore ? offset + limit : undefined;
    },
  });
};
