import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { 
  useListPrescriptions, 
  useCreatePrescription, 
  useDeletePrescription,
  getListPrescriptionsQueryKey,
  useListPatients
} from "@workspace/api-client-react";
import { format } from "date-fns";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";

import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { Plus, Trash2, Search } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

const prescriptionSchema = z.object({
  patientId: z.coerce.number().min(1, "Patient is required"),
  medicines: z.string().min(2, "Medicines are required"),
  instructions: z.string().optional(),
  diagnosis: z.string().optional(),
});

export default function Prescriptions() {
  const queryClient = useQueryClient();
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [search, setSearch] = useState("");

  const { data: prescriptions, isLoading } = useListPrescriptions();
  const { data: patients } = useListPatients();
  
  const createMutation = useCreatePrescription();
  const deleteMutation = useDeletePrescription();

  const form = useForm<z.infer<typeof prescriptionSchema>>({
    resolver: zodResolver(prescriptionSchema),
    defaultValues: {
      patientId: 0,
      medicines: "",
      instructions: "",
      diagnosis: "",
    },
  });

  const filteredPrescriptions = prescriptions?.filter(p => 
    p.patientName.toLowerCase().includes(search.toLowerCase()) || 
    p.medicines.toLowerCase().includes(search.toLowerCase())
  );

  const onSubmit = (data: z.infer<typeof prescriptionSchema>) => {
    const patient = patients?.find(p => p.id === data.patientId);
    if (!patient) return;

    createMutation.mutate({ 
      data: {
        ...data,
        patientName: patient.name,
      } 
    }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getListPrescriptionsQueryKey() });
        toast.success("Prescription added");
        setIsAddOpen(false);
        form.reset();
      },
    });
  };

  const handleDelete = (id: number) => {
    if (confirm("Delete this prescription?")) {
      deleteMutation.mutate({ id }, {
        onSuccess: () => {
          queryClient.invalidateQueries({ queryKey: getListPrescriptionsQueryKey() });
          toast.success("Prescription deleted");
        },
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold font-serif">Prescriptions</h1>
          <p className="text-muted-foreground mt-1">Patient medication records</p>
        </div>
        
        <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="h-4 w-4" /> Add Prescription
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle>New Prescription</DialogTitle>
            </DialogHeader>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="patientId"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Patient</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value?.toString()}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select patient" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {patients?.map(p => (
                            <SelectItem key={p.id} value={p.id.toString()}>{p.name}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="diagnosis"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Diagnosis</FormLabel>
                      <FormControl><Input {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="medicines"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Medicines</FormLabel>
                      <FormControl><Textarea className="h-24 resize-none" placeholder="e.g. Nux Vomica 30, Belladonna 200..." {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="instructions"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Instructions</FormLabel>
                      <FormControl><Textarea className="resize-none" placeholder="e.g. 5 drops in water 3 times a day" {...field} /></FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className="flex justify-end pt-4">
                  <Button type="submit" disabled={createMutation.isPending}>Save</Button>
                </div>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="bg-card border rounded-lg overflow-hidden">
        <div className="p-4 border-b flex items-center gap-2">
          <Search className="h-5 w-5 text-muted-foreground" />
          <Input 
            placeholder="Search by patient or medicine..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="max-w-md border-0 focus-visible:ring-0 px-0 shadow-none bg-transparent"
          />
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Date</TableHead>
              <TableHead>Patient</TableHead>
              <TableHead>Diagnosis</TableHead>
              <TableHead>Medicines</TableHead>
              <TableHead className="w-[80px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              Array(5).fill(0).map((_, i) => (
                <TableRow key={i}>
                  <TableCell><Skeleton className="h-5 w-24" /></TableCell>
                  <TableCell><Skeleton className="h-5 w-32" /></TableCell>
                  <TableCell><Skeleton className="h-5 w-24" /></TableCell>
                  <TableCell><Skeleton className="h-5 w-48" /></TableCell>
                  <TableCell><Skeleton className="h-8 w-8 rounded-md" /></TableCell>
                </TableRow>
              ))
            ) : filteredPrescriptions?.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                  No prescriptions found
                </TableCell>
              </TableRow>
            ) : (
              filteredPrescriptions?.map((p) => (
                <TableRow key={p.id}>
                  <TableCell className="whitespace-nowrap">{format(new Date(p.createdAt), 'MMM d, yyyy')}</TableCell>
                  <TableCell className="font-medium">{p.patientName}</TableCell>
                  <TableCell>{p.diagnosis || '-'}</TableCell>
                  <TableCell>
                    <div className="max-w-[300px]">
                      <p className="truncate">{p.medicines}</p>
                      {p.instructions && <p className="text-xs text-muted-foreground truncate">{p.instructions}</p>}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Button variant="ghost" size="icon" onClick={() => handleDelete(p.id)} className="text-destructive hover:bg-destructive/10">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
