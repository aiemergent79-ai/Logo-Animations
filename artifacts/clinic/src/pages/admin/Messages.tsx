import { useQueryClient } from "@tanstack/react-query";
import { 
  useListContactMessages, 
  useDeleteContactMessage,
  getListContactMessagesQueryKey
} from "@workspace/api-client-react";
import { format } from "date-fns";

import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Trash2, Mail, Phone, Calendar } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Messages() {
  const queryClient = useQueryClient();
  const { data: messages, isLoading } = useListContactMessages();
  const deleteMutation = useDeleteContactMessage();

  const handleDelete = (id: number) => {
    if (confirm("Delete this message?")) {
      deleteMutation.mutate({ id }, {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getListContactMessagesQueryKey() });
          toast.success("Message deleted");
        },
      });
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold font-serif">Inbox</h1>
        <p className="text-muted-foreground mt-1">Contact form submissions</p>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {isLoading ? (
          Array(3).fill(0).map((_, i) => (
            <Card key={i}>
              <CardHeader className="pb-3"><Skeleton className="h-6 w-1/3" /></CardHeader>
              <CardContent><Skeleton className="h-16 w-full" /></CardContent>
            </Card>
          ))
        ) : messages?.length === 0 ? (
          <div className="text-center py-16 bg-card border rounded-xl">
            <Mail className="h-12 w-12 mx-auto text-muted-foreground mb-4 opacity-50" />
            <h3 className="text-lg font-medium">No messages</h3>
            <p className="text-muted-foreground">Your inbox is empty.</p>
          </div>
        ) : (
          messages?.map((msg) => (
            <Card key={msg.id} className="relative overflow-hidden group">
              <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                 <Button variant="destructive" size="icon" onClick={() => handleDelete(msg.id)}>
                    <Trash2 className="h-4 w-4" />
                 </Button>
              </div>
              <CardHeader className="pb-2">
                <CardTitle className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-lg">
                  <span>{msg.name}</span>
                  <div className="flex flex-wrap gap-3 text-sm font-normal text-muted-foreground">
                    <span className="flex items-center gap-1"><Mail className="h-3 w-3" /> {msg.email}</span>
                    {msg.phone && <span className="flex items-center gap-1"><Phone className="h-3 w-3" /> {msg.phone}</span>}
                    <span className="flex items-center gap-1"><Calendar className="h-3 w-3" /> {format(new Date(msg.createdAt), 'MMM d, yyyy h:mm a')}</span>
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="bg-muted/50 p-4 rounded-md text-foreground whitespace-pre-wrap">
                  {msg.message}
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
