import { ArrowRight, Clock3, FileText } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function ContinueWorking() {
    return (
        <Card className="rounded-2xl p-6">
            <div className="flex h-full flex-col justify-between gap-6">
                <div>
                    <div className="mb-4 flex items-center gap-2">
                        <Clock3 className="size-5 text-primary" />

                        <span className="text-sm font-medium text-muted-foreground">
                            Continue Working
                        </span>
                    </div>

                    <h3 className="text-xl font-semibold">
                        Frontend Developer Resume
                    </h3>

                    <p className="mt-2 text-muted-foreground">
                        Last edited 2 hours ago.
                    </p>
                </div>

                <div className="space-y-3">
                    <div>
                        <div className="mb-2 flex items-center justify-between text-sm">
                            <span>Completion</span>

                            <span className="font-medium">
                                72%
                            </span>
                        </div>

                        <div className="h-2 rounded-full bg-muted">
                            <div className="h-full w-[72%] rounded-full bg-primary" />
                        </div>
                    </div>

                    <Button className="w-full sm:w-auto">
                        <FileText className="mr-2 size-4" />

                        Continue Resume

                        <ArrowRight className="ml-2 size-4" />
                    </Button>
                </div>
            </div>
        </Card>
    );
}