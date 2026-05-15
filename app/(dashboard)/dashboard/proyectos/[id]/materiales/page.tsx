"use client";

import { useEffect, useState } from "react";
import { PageHeader } from "@/components/layout/page-header";
import { ProjectTabs } from "@/components/projects/project-tabs";
import { MaterialSearch } from "@/components/materials/material-search";
import { SelectedMaterialsTable } from "@/components/materials/selected-materials-table";
import {
  addMaterialToProject,
  getProjectMaterials,
  removeProjectMaterial,
} from "@/features/materials/materials.api";
import type {
  MaterialSearchResult,
  ProjectMaterial,
} from "@/features/materials/materials.types";

type ProjectMaterialsPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default function ProjectMaterialsPage({
  params,
}: ProjectMaterialsPageProps) {
  const [projectId, setProjectId] = useState("");
  const [selectedMaterials, setSelectedMaterials] = useState<ProjectMaterial[]>(
    []
  );

  useEffect(() => {
    async function loadData() {
      const resolvedParams = await params;
      setProjectId(resolvedParams.id);

      const materials = await getProjectMaterials(resolvedParams.id);
      setSelectedMaterials(materials);
    }

    loadData();
  }, [params]);

  async function handleAddMaterial(material: MaterialSearchResult) {
    if (!projectId) return;

    const addedMaterial = await addMaterialToProject({
      projectId,
      material,
      quantity: 1,
    });

    setSelectedMaterials((current) => [addedMaterial, ...current]);
  }

  async function handleRemoveMaterial(materialId: string) {
    if (!projectId) return;

    await removeProjectMaterial({
      projectId,
      materialId,
    });

    setSelectedMaterials((current) =>
      current.filter((material) => material.id !== materialId)
    );
  }

  return (
    <div>
      <PageHeader
        title="Materiales"
        description="Busca, compara y selecciona materiales para construir una cotización más precisa."
      />

      {projectId ? <ProjectTabs projectId={projectId} /> : null}

      <div className="grid gap-8">
        <MaterialSearch onAddMaterial={handleAddMaterial} />

        <SelectedMaterialsTable
          materials={selectedMaterials}
          onRemove={handleRemoveMaterial}
        />
      </div>
    </div>
  );
}