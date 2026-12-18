/* Component static files
 */
package component

import "embed"

//go:embed css js favicon.svg
var Static embed.FS

var JSLibs []string = []string{
	"https://cdn.jsdelivr.net/npm/htmx.org@4.0.2",
	"/static/js/remove-me.js",
}
