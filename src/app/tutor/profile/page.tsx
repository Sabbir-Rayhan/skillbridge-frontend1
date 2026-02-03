"use client";

import { useForm } from "@tanstack/react-form";
import { z } from "zod";
import { updateTutorProfile } from "@/actions/tutor.action"; // Fixed import path
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { useState } from "react";
import { toast } from "sonner"; // Switched to Sonner

export default function TutorProfilePage() {
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm({
    defaultValues: {
      bio: "",
      specialties: "",
      experience: 0,
      hourlyRate: 0,
    },
    onSubmit: async ({ value }) => {
      setIsLoading(true);
      try {
        const formattedData = {
          bio: value.bio,
          experience: Number(value.experience),
          hourlyRate: Number(value.hourlyRate),
          // CHANGE THIS LINE: rename specialties to categories
          categories: value.specialties
            .split(",")
            .map((s) => s.trim())
            .filter((s) => s !== ""),
        };

        const result = await updateTutorProfile(formattedData);
        toast.success("Profile updated successfully!");
      } catch (error: any) {
        // This will now catch the "Error creating profile" from your backend
        toast.error(error.message || "Failed to update profile");
      } finally {
        setIsLoading(false);
      }
    },
  });

  return (
    <div className="max-w-2xl mx-auto py-10">
      <Card>
        <CardHeader>
          <CardTitle>Tutor Profile</CardTitle>
          <CardDescription>
            Complete your profile to appear in search results.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              e.stopPropagation();
              form.handleSubmit();
            }}
            className="space-y-6"
          >
            {/* Bio */}
            <form.Field
              name="bio"
              validators={{
                onChange: ({ value }) =>
                  value.length < 10
                    ? "Bio must be at least 10 characters"
                    : undefined,
              }}
              children={(field) => (
                <div className="space-y-2">
                  <Label htmlFor={field.name}>Bio / Introduction</Label>
                  <Textarea
                    id={field.name}
                    placeholder="Tell students about your teaching style..."
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(e) => field.handleChange(e.target.value)}
                    className={
                      field.state.meta.errors.length ? "border-red-500" : ""
                    }
                  />
                  {field.state.meta.errors.length > 0 && (
                    <p className="text-red-500 text-sm">
                      {field.state.meta.errors.join(", ")}
                    </p>
                  )}
                </div>
              )}
            />

            {/* Specialties */}
            <form.Field
              name="specialties"
              validators={{
                onChange: ({ value }) =>
                  value.length < 3
                    ? "Please add at least one subject"
                    : undefined,
              }}
              children={(field) => (
                <div className="space-y-2">
                  <Label htmlFor={field.name}>Subjects (Comma separated)</Label>
                  <Input
                    id={field.name}
                    placeholder="e.g. Mathematics, Physics, English"
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(e) => field.handleChange(e.target.value)}
                    className={
                      field.state.meta.errors.length ? "border-red-500" : ""
                    }
                  />
                  <p className="text-xs text-muted-foreground">
                    Separate multiple subjects with commas.
                  </p>
                  {field.state.meta.errors.length > 0 && (
                    <p className="text-red-500 text-sm">
                      {field.state.meta.errors.join(", ")}
                    </p>
                  )}
                </div>
              )}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Experience */}
              <form.Field
                name="experience"
                children={(field) => (
                  <div className="space-y-2">
                    <Label htmlFor={field.name}>Years of Experience</Label>
                    <Input
                      id={field.name}
                      type="number"
                      min="0"
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(e) =>
                        field.handleChange(Number(e.target.value))
                      }
                    />
                  </div>
                )}
              />

              {/* Hourly Rate */}
              <form.Field
                name="hourlyRate"
                children={(field) => (
                  <div className="space-y-2">
                    <Label htmlFor={field.name}>Hourly Rate ($)</Label>
                    <Input
                      id={field.name}
                      type="number"
                      min="1"
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(e) =>
                        field.handleChange(Number(e.target.value))
                      }
                    />
                  </div>
                )}
              />
            </div>

            <Button
              type="submit"
              className="w-full sm:w-auto"
              disabled={isLoading}
            >
              {isLoading ? "Saving..." : "Save Profile"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
