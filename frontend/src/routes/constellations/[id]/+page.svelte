<script>
  import "$lib/styles/voyage.css";
  import VolumeCover from "$lib/components/voyage/VolumeCover.svelte";
  import Form from "$lib/components/form/Form.svelte";

  // Retrieve data passed to the constellation page
  let { data, form } = $props();

  // Derived so they refresh after an update or upload action
  let constellation = $derived(form?.constellation ?? data.constellation);
  let success = $derived(form?.success);
  let error = $derived(form?.error ?? data.error);

  const fields = [
    { id: "name", label: "Name", type: "text" },
    { id: "shape", label: "Shape", type: "text" },
    { id: "area", label: "Area (sq. deg.)", type: "text" },
    { id: "abbreviation", label: "Abbreviation", type: "text" }
  ];
</script>

<main class="voyage">
  <VolumeCover
    compact
    series="Volume I · Constellations"
    title={constellation?.name ?? "Not found"}
    subtitle={constellation?.shape}
    image={constellation?.imagePath}
    alt={constellation?.name}
    icon={"\u{E370}"}
    next="#record"
  />

  <!--
  Attributes of the current constellation, image upload,
  and the constellation in its raw JSON form from the backend API
  -->
  <section id="record">
    {#key constellation}
      <Form data={constellation} {success} {error} {fields} />
    {/key}
  </section>
</main>
