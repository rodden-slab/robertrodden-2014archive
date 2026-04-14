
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
'<p class="acpab"><img src="./acpa/ACPAl.gif" /><br /><br />Bienvenue au Centre de ressources 2011-2012 sur les transports de <font class="acpac"><a href="http://www.ciment.ca/" target="_blank">l’Association Canadienne du Ciment (ACC)</a></font>.  Cette section du CD contient 40 publications de l’ACC en français. On peut visualiser les publications anglaises de l’ACC et de l’ACPA à la section anglaise du CD.<br /><br />Toutes les publications sont en format PDF et incluent un index complet pour faciliter la recherche par mots-clés. <font class="acpac"><a  href="http://www.adobe.com/products/acrobat/readstep2.html">Cliquez ici</a></font> ou sur le logo d’Adobe Reader ci-dessous pour télécharger la dernière version du logiciel Adobe Acrobat Reader.<br /><br />Pour débuter votre recherche, tapez un ou des mots-clés (en suivant les règles décrites sous le bouton recherche) dans la barre de recherche, puis cliquez “Rechercher”. Si vous connaissez le code de la publication de l’ACC ou de l’ACPA que vous désirez consulter (par exemple, TP-RCC-001, EB238P, etc.), entrez ce code et le fichier sera inclus dans la liste des résultats de même que tout document y faisant référence.<br /><br />Pour une consultation rapide, des liens à des catégories de publication seront affichés dans une colonne à gauche. <br /><br /> <strong>Note:</strong> Lorsque vous cliquez pour visualiser une publication, une nouvelle fenêtre du navigateur s’ouvrira et la publication s’affichera après son téléchargement. Le temps nécessaire au téléchargement varie selon la taille de la publication. Soyez patient car le processus peut prendre un peu de temps.</p>'+
'</tr></table>'+
'<table width="100%" border="0" cellpadding="12" cellspacing="0"><form name="queryform" action="%formaction%"><tr>'+
'<td bgcolor="#FFFFFF">'+
'%input%&nbsp;<input type="submit" value="Rechercher"><br /><br />'+
'<font class="acpahelp"><p><b>Options de recherche:</b><br />'+
'<b>OR</b> - L´opérateur booléen "OR" cherche tout mot-clé. Il s´agit du mode de recherche par défaut. Exemple: <i>joint or fissure</i><br />'+
'<b>AND</b> - L´opérateur booléen "AND" cherche tous les mots-clés. Exemple: <i>joint and fissure</i><br />'+
'<b>NOT</b> - L´opérateur booléen "NOT" exclut des mots-clés. Exemple: <i>joint not fissure</i><br />'+
'<b>*</b> Les opérateurs peuvent être combinés. Exemple: <i>joint and fissure not PBAC</i><br /></font><br />'+
'<font class="acpac"><a href="http://www.cement.ca/" target="_blank">CAC</a> | <a href="http://www.acpa.org/" target="_blank">ACPA</a> | <a href="http://apps.acpa.org/apps/" target="_blank">ACPA Apps</a> | <a href="http://resources.acpa.org/" target="_blank">ACPA Resources Center</a> | <a href="http://web.mit.edu/cshub/" target="_blank">MIT CSH</a> | <a href="ACPA DISTRIBUTION LICENSING AGREEMENT.pdf" target="_blank">ACPA Licensing Agreement</a></font>'+
'</td></tr></form><td align="right"><a href="http://www.adobe.com/products/acrobat/readstep2.html" target="_blank"><img src="./acpa/adobe.gif" border="0"/></a>'+
'</td></table>';


var TopResultTemplate =
'<table width="100%" border="0" cellpadding="12" cellspacing="0"><form name="queryform" action="%formaction%"><tr>'+
'<td bgcolor="#FFFFFF">'+
'%input%&nbsp;<input type="submit" value="Rechercher">'+
'</td><td bgcolor="#FFFFFF" align="right"><img src="./acpa/ACPAr.gif" /></td></tr></form></table>'+
'<table width="100%" border="0" cellpadding="4" cellspacing="0"><tr>'+
'<td class="acpainfo">Votre recherche dans les publications "<b>%keys%</b>" a produit %found% résultats.</td>'+
'<td class="acpainfo" align="right">Page %page% de %pages%</td>'+
'</tr></table>';

var LinkTemplate =
'<table width="100%" border="0" cellpadding="12" cellspacing="0"><td bgcolor="#FFFFFF"><br /><p>%num%. <a class="acpares" href="%url%" target="_blank">%captionorurl%</a><br />'+
'%description%<br />'+
'Accuracy: %accuracy%% - Category:%cat%<br /></p></tr></table>';

var LinkWithoutDescTemplate =
'<table width="100%" border="0" cellpadding="12" cellspacing="0"><td bgcolor="#FFFFFF"><br /><p>%num%. <a class="acpares" href="%url%" target="_blank">%captionorurl%</a><br />'+
'Accuracy: %accuracy%% - Category:%cat%<br /></p></tr></table>';

var NotFoundTemplate =
'<table width="100%" border="0" cellpadding="12" cellspacing="0"><td bgcolor="#FFFFFF"><br />Votre recherche n´a produit aucun résultats; veuillez vérifier l´orthographe ou essayer des mots-clés différents ou moins de mots-clés.</tr></table>';

var BottomResultTemplate =
'<table width="100%" border="0" cellpadding="4" cellspacing="0"><td bgcolor="#FFFFFF">'+
'<br /><center><p class="acpapag">%pagesnav%</p></center>'+
'</tr></table>'+
'<table width="100%" border="0" cellpadding="4" cellspacing="0"><tr>'+
'<td class="acpainfo">Votre recherche dans les publications "<b>%keys%</b>" a produit %found% résultats.</td>'+
'<td class="acpainfo" align="right">Page %page% de %pages%</td>'+
'</tr><br /></table>'+
'<table width="100%" border="0" cellpadding="12" cellspacing="0"><form name="queryform" action="%formaction%"><tr>'+
'<td bgcolor="#FFFFFF">'+
'%input%&nbsp;<input type="submit" value="Rechercher"><br /><br />'+
'<font class="acpahelp"><p><b>Options de recherche:</b><br />'+
'<b>OR</b> - L´opérateur booléen "OR" cherche tout mot-clé. Il s´agit du mode de recherche par défaut. Exemple: <i>joint or fissure</i><br />'+
'<b>AND</b> - L´opérateur booléen "AND" cherche tous les mots-clés. Exemple: <i>joint and fissure</i><br />'+
'<b>NOT</b> - L´opérateur booléen "NOT" exclut des mots-clés. Exemple: <i>joint not fissure</i><br />'+
'<b>*</b> Les opérateurs peuvent être combinés. Exemple: <i>joint and fissure not PBAC</i><br /></font><br />'+
'<font class="acpac"><a href="searchf.html">Recherche en français</a> | <a href="http://www.cement.ca/" target="_blank">CAC</a> | <a href="http://www.acpa.org/" target="_blank">ACPA</a> | <a href="http://apps.acpa.org/apps/" target="_blank">ACPA Apps</a> | <a href="http://resources.acpa.org/" target="_blank">ACPA Resources Center</a> | <a href="http://web.mit.edu/cshub/" target="_blank">MIT CSH</a> | <a href="ACPA DISTRIBUTION LICENSING AGREEMENT.pdf" target="_blank">ACPA Licensing Agreement</a></font>'+
'</td></tr></form></table>';
