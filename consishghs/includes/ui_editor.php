<script type="text/javascript" src="../tinymce/tinymce.min.js"></script>
<script type="text/javascript">
tinymce.init({
	forced_root_block : "",
	selector: "textarea",
	// ===========================================
	// INCLUDE THE PLUGIN
	// ===========================================
	plugins: [
		"advlist autolink lists link image charmap anchor",
		"searchreplace visualblocks code fullscreen",
		"media table contextmenu paste jbimages"
	],
	// ===========================================
	// PUT PLUGIN'S BUTTON on the toolbar
	// ===========================================
	toolbar: "undo redo | styleselect | bold italic | alignleft aligncenter alignright alignjustify | bullist numlist outdent indent | link image jbimages",
	// ===========================================
	// SET RELATIVE_URLS to FALSE (This is required for images to display properly)
	// ===========================================
	relative_urls: false
});
</script>