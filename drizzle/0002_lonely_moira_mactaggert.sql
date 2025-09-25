CREATE TABLE "links" (
	"id" serial PRIMARY KEY NOT NULL,
	"title" varchar(255) NOT NULL,
	"destination" varchar(255) NOT NULL,
	"back_half" varchar(255),
	"short_link" varchar(255) NOT NULL,
	"creator" serial NOT NULL,
	"total_visit_count" integer DEFAULT 0,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "links_back_half_unique" UNIQUE("back_half")
);
--> statement-breakpoint
ALTER TABLE "links" ADD CONSTRAINT "links_creator_users_id_fk" FOREIGN KEY ("creator") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;