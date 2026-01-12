import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { flightApi } from "../api/api";

export const useFlights = () => {
    const queryClient = useQueryClient();

    const query = useQuery({
        queryKey: ['flights'],
        queryFn: flightApi.getAll,
    });


    const createMutation = useMutation({
        mutationFn: flightApi.create,
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ['flights']})
    })


    const deleteMutation = useMutation({
        mutationFn: flightApi.delete,
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ['flights'] }),
    })

    return { query ,createMutation , deleteMutation}
}