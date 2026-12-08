<script>
  import "$lib/styles/voyage.css";
  import VolumeCover from "$lib/components/voyage/VolumeCover.svelte";
  import Form from "$lib/components/form/Form.svelte";

  // Retrieve data passed to the galaxy page
  let { data, form } = $props();

  // Derived so they refresh after an update or upload action
  let galaxy = $derived(form?.galaxy ?? data.galaxy);
  let success = $derived(form?.success);
  let error = $derived(form?.error ?? data.error);

  // e.g. BARRED_SPIRAL -> "Barred spiral"
  const galaxyType = (type) =>
    type ? type.charAt(0) + type.slice(1).toLowerCase().replaceAll("_", " ") : "";

  const fields = [
    { id: "name", label: "Name", type: "text" },
    { id: "type", label: "Type", type: "text" },
    { id: "distance", label: "Distance (light years)", type: "text" },
    { id: "size", label: "Diameter (light years)", type: "text" },
    { id: "brightness", label: "Brightness (apparent magnitude)", type: "text" }
  ];

  // Location, label and name of parent object
  let parent = $derived({
    location: "constellations",
    label: "Constellation",
    initialName: galaxy?.constellation?.name || ""
  });
</script>

<main class="voyage">
  <VolumeCover
    compact
    series="Volume II · Galaxies"
    title={galaxy?.name ?? "Not found"}
    subtitle={galaxyType(galaxy?.type)}
    foil="teal"
    image={galaxy?.imagePath}
    alt={galaxy?.name}
    icon={"\u{E243}"}
    next="#record"
  />

  <!--
  Attributes of the current galaxy, image upload,
  and the galaxy in its raw JSON form from the backend API
  -->
  <section id="record">
    {#key galaxy}
      <Form data={galaxy} {success} {error} {fields} lookup={parent} />
    {/key}
  </section>
</main>
