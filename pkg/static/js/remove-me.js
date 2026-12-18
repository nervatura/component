(function() {
  function maybeRemoveMe(elt) {
    var timing = elt.getAttribute('remove-me') || elt.getAttribute('data-remove-me')
    if (timing) {
      setTimeout(function() {
        elt.remove()
      }, htmx.parseInterval(timing))
    }
  }

  htmx.registerExtension('remove-me', {
    htmx_after_init: function(elt) {
      if (elt.getAttribute) {
        maybeRemoveMe(elt)
      }
    }
  })
})()
