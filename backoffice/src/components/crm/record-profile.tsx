"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Mail, Phone, Building2 } from "lucide-react";
import { AppSidebar } from "@/components/app-sidebar";
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Skeleton } from "@/components/ui/skeleton";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Card, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Loader2 } from "lucide-react";
import { StagePath } from "./stage-path";
import { ProjectMiniList } from "@/components/projects/workspace";
import { RecordDetail } from "./record-detail";
import { RecordForm } from "./record-form";
import { RelatedRecords } from "./related-records";
import { TasksWorkspace } from "@/components/tasks/workspace";
import { NotesWorkspace } from "@/components/notes/workspace";
import { crmAPI, stageLabel, type CRMDetail, type CRMKind, type CRMRecord } from "@/lib/crm";
import { recordHref } from "@/lib/tasks";

export function RecordProfile({ id, kind }: { id: string; kind: CRMKind }) {
  const router=useRouter();
  const [detail,setDetail]=useState<CRMDetail | null>(null),[error,setError]=useState(""),[revision,setRevision]=useState(0),[editing,setEditing]=useState(false);
  const [tab,setTab]=useState("overview");
  const [stageBusy,setStageBusy]=useState(false),[lostFor,setLostFor]=useState(""),[lostReason,setLostReason]=useState("");
  // Opened from the list's Edit action — show the form, then tidy the URL.
  useEffect(()=>{
    if(new URLSearchParams(window.location.search).get("edit")!=="1")return;
    setEditing(true);
    window.history.replaceState(null,"",window.location.pathname);
  },[]);
  useEffect(()=>{const controller=new AbortController();setError("");crmAPI<CRMDetail>(`/${id}`,undefined,controller.signal).then(data=>{if(data.record.kind!==kind){router.replace(recordHref(data.record.kind,id));return;}setDetail(data);}).catch(e=>{if(!controller.signal.aborted)setError(e.message);});return()=>controller.abort();},[id,kind,revision,router]);
  const record=detail?.record;
  async function setStage(next:string,reason=""){
    if(!record||next===record.stage)return;
    // "Failed" needs a reason, so it is collected in a prompt before saving.
    if(next==="lost"&&!reason){setLostReason("");setLostFor(next);return;}
    setStageBusy(true);setError("");
    try{
      await crmAPI(`/${record.id}`,stagePayload(record,next,reason));
      setLostFor("");
      setRevision(v=>v+1);
    }catch(e){setError(e instanceof Error?e.message:"Could not change the stage");}
    finally{setStageBusy(false);}
  }
  return <SidebarProvider><AppSidebar onError={setError} /><SidebarInset className="min-w-0">
    <header className="flex h-16 items-center gap-3 border-b px-6"><SidebarTrigger /><Link href={`/dashboard/crm/${kind==="lead"?"leads":"clients"}`} className="text-muted-foreground hover:text-foreground">{kind==="lead"?"Leads":"Clients"}</Link><span>/</span><span className="truncate">{record?.name||"Profile"}</span></header>
    <div className="min-w-0 space-y-6 p-4 md:p-8">
      <Button asChild variant="ghost" size="sm"><Link href={`/dashboard/crm/${kind==="lead"?"leads":"clients"}`}><ArrowLeft />Back to {kind==="lead"?"leads":"clients"}</Link></Button>
      {error&&<Alert variant="destructive"><AlertDescription>{error}<Button variant="outline" size="sm" className="ml-3" onClick={()=>setRevision(v=>v+1)}>Retry</Button></AlertDescription></Alert>}
      {!detail&&!error?<Skeleton className="h-96 w-full" />:detail&&<>
        <div className="flex items-start gap-4"><Avatar className="size-16"><AvatarFallback className="text-xl">{detail.record.name.split(/\s+/).map(s=>s[0]).slice(0,2).join("").toUpperCase()}</AvatarFallback></Avatar><div className="min-w-0"><div className="flex flex-wrap items-center gap-3"><h1 className="break-words text-3xl font-semibold tracking-tight">{detail.record.name}</h1><Badge variant="outline" className="capitalize">{kind}</Badge></div><div className="mt-2 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
          {detail.record.company&&<span className="inline-flex items-center gap-2"><Building2 className="size-4" />{detail.record.company}</span>}
          {detail.record.email&&<a className="inline-flex items-center gap-2 hover:text-foreground" href={`mailto:${detail.record.email}`}><Mail className="size-4" />{detail.record.email}</a>}
          {detail.record.phone&&<a className="inline-flex items-center gap-2 hover:text-foreground" href={`tel:${detail.record.phone}`}><Phone className="size-4" />{detail.record.phone}</a>}
        </div></div></div>
        <Card><CardContent className="pt-6"><StagePath
          stage={detail.record.stage}
          busy={stageBusy}
          disabled={detail.record.kind==="client"}
          onSelect={value=>setStage(value)}
        />
        {detail.record.kind==="client"&&<p className="mt-3 text-xs text-muted-foreground">This client came through the full pipeline. Stage changes happen on the original lead.</p>}
        </CardContent></Card>
        <Tabs value={tab} onValueChange={value=>{setTab(value);if(value==="overview")setRevision(v=>v+1);}}>
          <TabsList className="flex h-auto w-full flex-wrap justify-start sm:w-fit"><TabsTrigger className="whitespace-normal text-xs sm:text-sm" value="overview">Overview & activity</TabsTrigger><TabsTrigger className="whitespace-normal text-xs sm:text-sm" value="projects">Projects</TabsTrigger><TabsTrigger className="whitespace-normal text-xs sm:text-sm" value="tasks">Tasks</TabsTrigger><TabsTrigger className="whitespace-normal text-xs sm:text-sm" value="notes">Notes</TabsTrigger><TabsTrigger className="whitespace-normal text-xs sm:text-sm" value="related">Related records</TabsTrigger></TabsList>
          <TabsContent value="overview" className="mt-6"><RecordDetail detail={detail} onEdit={()=>setEditing(true)} onChanged={()=>setRevision(v=>v+1)} onConverted={clientID=>router.push(recordHref("client",clientID))} /></TabsContent>
          <TabsContent value="projects" className="mt-6"><ProjectMiniList recordID={id} /></TabsContent>
          <TabsContent value="tasks" className="mt-6"><TasksWorkspace record={{id:detail.record.id,name:detail.record.name}} /></TabsContent>
          <TabsContent value="notes" className="mt-6"><NotesWorkspace record={{id:detail.record.id,name:detail.record.name}} /></TabsContent>
          <TabsContent value="related" className="mt-6"><RelatedRecords id={id} /></TabsContent>
        </Tabs>
        <Dialog open={!!lostFor} onOpenChange={open=>{if(!open&&!stageBusy)setLostFor("");}}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Mark {detail.record.name} as {stageLabel("lost").toLowerCase()}?</DialogTitle>
              <DialogDescription>Record why this lead did not go ahead. You can reopen it later by picking another stage.</DialogDescription>
            </DialogHeader>
            <div className="space-y-2">
              <Label htmlFor="lost-reason">Reason</Label>
              <Textarea id="lost-reason" maxLength={1000} value={lostReason} disabled={stageBusy} placeholder="Went with another supplier, budget pulled, no reply…" onChange={e=>setLostReason(e.target.value)} />
            </div>
            <DialogFooter>
              <Button variant="outline" disabled={stageBusy} onClick={()=>setLostFor("")}>Cancel</Button>
              <Button variant="destructive" disabled={stageBusy||!lostReason.trim()} onClick={()=>setStage("lost",lostReason.trim())}>
                {stageBusy&&<Loader2 className="animate-spin" />}Mark as failed
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
        <Dialog open={editing} onOpenChange={setEditing}><DialogContent className="max-h-[90svh] overflow-y-auto sm:max-w-2xl"><DialogHeader><DialogTitle>Edit {kind}</DialogTitle><DialogDescription>Update contact details, the opportunity, and next steps.</DialogDescription></DialogHeader>{editing&&<RecordForm kind={kind} record={detail.record} onSaved={()=>{setEditing(false);setRevision(v=>v+1);}} onCancel={()=>setEditing(false)} />}</DialogContent></Dialog>
      </>}
    </div>
  </SidebarInset></SidebarProvider>;
}

/** The record endpoint replaces the whole record, so carry every field over. */
function stagePayload(record:CRMRecord,stage:string,reason:string){
  return {
    kind:record.kind,name:record.name,company:record.company,phone:record.phone,
    email:record.email,source:record.source,campaign:record.campaign,
    interest:record.interest,value_minor:record.value_minor,currency:record.currency,
    stage,lost_reason:stage==="lost"?reason:"",
    next_follow_up:record.next_follow_up?.slice(0,10)||"",
    notes:record.notes,version:record.version,
  };
}
