
var CurFile = 'searchf.html';
var DefSearchStyle = 'o';   //'o' - OR, 'a' - AND
var PartsOfWordsSearch = 1; //1 - on, 0 - off
var PercentLimit = 1;       //The script shows pages with Accuracy > PercentLimit
var SortResult = 1;         //1 - on, 0 - off
var DefLinksPerPage = 10;
var InputLength = 50;
var ShortInputLength = 30;
var Icons ='doc,m3u,mp3,ogg,pdf,rtf,txt,wri,xls,zip';
var IconsDirectory = './acpa/';
var CatSeparator = ' | ';
var PageSeparator = ' &nbsp;';

var PagesNavigatorMaxOffset = 5;
var PrevPage = '<b class="acpanav">Previous</b><img src="./acpa/prev.gif" border="0" align="absmiddle" />';
var NextPage = '<img src="./acpa/next.gif" border="0" align="absmiddle" /><b class="acpanav">Next</b>';

var FirstTemplate =
'<table width="100%" border="0" cellpadding="12" cellspacing="0"><td bgcolor="#FFFFFF">'+
'<p class="acpab"><img src="./acpa/ACPAl.gif" /><br /><br />Bienvenue au Centre de ressources 2008 sur les transports de <font class="acpac"><a href="http://www.ciment.ca/" target="_blank">l’Association Canadienne du Ciment (ACC)</a></font>.  Cette section du CD renferme 30 publications de l’ACC en français. On peut visualiser les publications anglaises de l’ACC et de l’ACPA à la section anglaise du CD.<br /><br />Toutes les publications sont en format PDF et incluent un index complet pour faciliter la recherche par mots-clés. <font class="acpac"><a  href="http://www.adobe.com/products/acrobat/readstep2.html">Cliquez ici</a></font> ou sur le logo d’Adobe Reader ci-dessous pour télécharger la dernière version du logiciel Adobe Acrobat Reader.<br /><br />Pour débuter la recherche, tapez un ou des mots-clés (en suivant les règles décrites sous le bouton recherche) dans la barre de recherche, puis cliquez “Rechercher”. Si vous connaissez le code de la publication ou du document de l’ACC ou de l’ACPA que vous recherchez (par exemple, TP-RCC-001, EB204P, etc.), entrez ce code et le dossier sera inclus dans la liste des résultats de même que tout document y faisant référence.<br /><br />Pour une consultation rapide, des liens à des catégories de publication seront affichés dans une colonne à gauche. <br /><br /> <strong>Note:</strong> Lorsque vous cliquez pour visualiser une publication, une nouvelle fenêtre du navigateur s’ouvrira et la publication s’affichera après son téléchargement. Le temps nécessaire au téléchargement varie selon la taille de la publication. Soyez patient car le processus peut prendre un peu de temps.</p>'+
'</tr></table>'+
'<table width="100%" border="0" cellpadding="12" cellspacing="0"><form name="queryform" action="%formaction%"><tr>'+
'<td bgcolor="#FFFFFF">'+
'%input%&nbsp;<input type="submit" value="Rechercher"><br /><br />'+
'<font class="acpahelp"><p><b>Options de recherche:</b><br />'+
'<b>OR</b> - Conducts "OR" boolean search (any keyword). This is the default mode. Example: <i>joint or crack</i><br />'+
'<b>AND</b> - Conducts "AND" boolean search (all keywords). Example: <i>joint and crack</i><br />'+
'<b>NOT</b> - Conducts "NOT" boolean search (not these keywords). Example: <i>joint not crack</i><br />'+
'<b>*</b> Operators can also be combined. Example: <i>joint and crack not CRCP</i><br /></font><br />'+
'<font class="acpac"><a href="http://www.ciment.ca/" target="_blank">Ciment.ca</a> | <a href="ACPA DISTRIBUTION LICENSING AGREEMENT.pdf" target="_blank">ACPA Licensing Agreement</a>  | <a href="http://www.pavement.com/" target="_blank">Pavement.com</a> | <a href="http://www.pavements4life.com/" target="_blank">Pavements4Life.com</a></font>'+
'</td></tr></form><td align="right"><a href="http://www.adobe.com/products/acrobat/readstep2.html" target="_blank"><img src="./acpa/adobe.gif" border="0"/></a>'+
'</td></table>';


var TopResultTemplate =
'<table width="100%" border="0" cellpadding="12" cellspacing="0"><form name="queryform" action="%formaction%"><tr>'+
'<td bgcolor="#FFFFFF">'+
'%input%&nbsp;<input type="submit" value="Rechercher">'+
'</td><td bgcolor="#FFFFFF" align="right"><img src="./acpa/ACPAr.gif" /></td></tr></form></table>'+
'<table width="100%" border="0" cellpadding="4" cellspacing="0"><tr>'+
'<td class="acpainfo">Your publications query "<b>%keys%</b>" found %found% results.</td>'+
'<td class="acpainfo" align="right">Page %page% of %pages%</td>'+
'</tr></table>';

var LinkTemplate =
'<table width="100%" border="0" cellpadding="12" cellspacing="0"><td bgcolor="#FFFFFF"><br /><p>%num%. <a class="acpares" href="%url%" target="_blank">%captionorurl%</a><br />'+
'%description%<br />'+
'Accuracy: %accuracy%% - Category:%cat%<br /></p></tr></table>';

var LinkWithoutDescTemplate =
'<table width="100%" border="0" cellpadding="12" cellspacing="0"><td bgcolor="#FFFFFF"><br /><p>%num%. <a class="acpares" href="%url%" target="_blank">%captionorurl%</a><br />'+
'Accuracy: %accuracy%% - Category:%cat%<br /></p></tr></table>';

var NotFoundTemplate =
'<table width="100%" border="0" cellpadding="12" cellspacing="0"><td bgcolor="#FFFFFF"><br /><ul><li>Check your spelling.'+
'<li>Try different or fewer keywords.'+
'<li>Search for keywords to use in the glossary.'+
'</ul></tr></table>';

var BottomResultTemplate =
'<table width="100%" border="0" cellpadding="4" cellspacing="0"><td bgcolor="#FFFFFF">'+
'<br /><center><p class="acpapag">%pagesnav%</p></center>'+
'</tr></table>'+
'<table width="100%" border="0" cellpadding="4" cellspacing="0"><tr>'+
'<td class="acpainfo">Your publications query "<b>%keys%</b>" found %found% results.</td>'+
'<td class="acpainfo" align="right">Page %page% of %pages%</td>'+
'</tr><br /></table>'+
'<table width="100%" border="0" cellpadding="12" cellspacing="0"><form name="queryform" action="%formaction%"><tr>'+
'<td bgcolor="#FFFFFF">'+
'%input%&nbsp;<input type="submit" value="Rechercher"><br /><br />'+
'<font class="acpahelp"><p><b>Search Options:</b><br />'+
'<b>OR</b> - Conducts "OR" boolean search (any keyword). This is the default mode. Example: <i>joint or crack</i><br />'+
'<b>AND</b> - Conducts "AND" boolean search (all keywords). Example: <i>joint and crack</i><br />'+
'<b>NOT</b> - Conducts "NOT" boolean search (not these keywords). Example: <i>joint not crack</i><br />'+
'<b>*</b> Operators can also be combined. Example: <i>joint and crack not CRCP</i><br /></font><br />'+
'<font class="acpac"><a href="searchf.html">Recherche en français</a> | <a href="http://www.ciment.ca/" target="_blank">Ciment.ca</a> | <a href="ACPA DISTRIBUTION LICENSING AGREEMENT.pdf" target="_blank">Licensing Agreement</a>  | <a href="http://www.pavement.com/" target="_blank">Pavement.com</a> | <a href="http://www.pavements4life.com/" target="_blank">Pavements4Life.com</a></font>'+
'</td></tr></form></table>';
