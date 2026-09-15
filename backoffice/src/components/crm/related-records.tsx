"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { FileText, Receipt, ArrowUpRight } from "lucide-react";
import { crmAPI, displayDate } from "@/lib/crm";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Empty, EmptyHeader, EmptyTitle, EmptyDescription } from "@/components/ui/empty";
import { Skeleton } from "@/components/ui/skeleton";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "@/components/ui/table";

type RelatedDocument = { id: string; number: string; kind: "quotation" | "invoice"; status: string; issue_date: string };
export function RelatedRecords({ id }: { id: string }) {
  const [documents,setDocuments]=useState<RelatedDocument[] | null>(null),[error,setError]=useState(""),[revision,setRevision]=useState(0);
  useEffect(()=>{const controller=new AbortController();setError("");crmAPI<{documents:RelatedDocument[]}>(`/${id}/related`,undefined,controller.signal).then(data=>setDocuments(data.documents)).catch(e=>{if(!controller.signal.aborted)setError(e.message);});return()=>controller.abort();},[id,revision]);
  return <div className="space-y-4">{error&&<Alert variant="destructive"><AlertDescription>{error}<Button variant="outline" size="sm" className="ml-3" onClick={()=>setRevision(v=>v+1)}>Retry</Button></AlertDescription></Alert>}
    <Card><CardHeader><CardTitle>Quotations & invoices</CardTitle><CardDescription>Documents linked to this contact, including its original lead or converted client.</CardDescription></CardHeader><CardContent>
      {!documents&&!error?<Skeleton className="h-40 w-full" />:documents?.length?<Table><TableHeader><TableRow><TableHead>Document</TableHead><TableHead>Type</TableHead><TableHead>Status</TableHead><TableHead>Issue date</TableHead></TableRow></TableHeader><TableBody>{documents.map(d=><TableRow key={`${d.kind}-${d.id}`}><TableCell><Link className="inline-flex items-center gap-2 font-medium text-primary hover:underline" href={`/dashboard/${d.kind==="quotation"?"quotations":"invoices"}/${d.id}`}>{d.kind==="quotation"?<FileText className="size-4" />:<Receipt className="size-4" />}{d.number}<ArrowUpRight className="size-3" /></Link></TableCell><TableCell className="capitalize">{d.kind}</TableCell><TableCell><Badge variant="secondary" className="capitalize">{d.status}</Badge></TableCell><TableCell>{displayDate(d.issue_date)}</TableCell></TableRow>)}</TableBody></Table>:!error&&<Empty><EmptyHeader><EmptyTitle>No related documents yet</EmptyTitle><EmptyDescription>Quotations and invoices billed to this lead or client will appear here.</EmptyDescription></EmptyHeader></Empty>}
    </CardContent></Card>
  </div>;
}
