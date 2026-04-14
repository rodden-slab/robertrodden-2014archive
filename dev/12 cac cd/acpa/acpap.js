
var CurFile = 'searche.html';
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
'<p class="acpab"><img src="./acpa/ACPAl.gif" /><br /><br />Welcome to the 2012-2013 Transportation Resource Library for the <font class="acpac"><a href="http://www.cement.ca/" target="_blank">Cement Association of Canada (CAC)</a></font>.  This section contains 233 CAC, ACPA, and MIT publications in English.<br /><br />All publications are in PDF format and completely indexed, allowing you to easily search all of the publications for any keyword(s).   <font class="acpac"><a  href="http://www.adobe.com/products/acrobat/readstep2.html">Click here</a></font> or on the Adobe Reader logo at the bottom to download the latest version of Adobe Acrobat Reader.<br /><br />To begin your search, enter any keyword or combination of keywords (please follow the rules described below the search button) into the search bar and hit "Search Publications".  If you know the CAC or ACPA publication code of the document you wish to find (e.g., TP-RCC-001, EB238P, etc.), simply enter the code and the file will be included in the list of results, along with any documents that might reference it.  <br /><br />For quick reference, a set of links for the publication categories will be posted in the left hand column.<br /><br /> <strong>Note:</strong> When you click to view a publication, a separate browser window will pop up and the publication will come into view after loading. The time it takes for the publication to appear will depend upon its file size. Please be patient during this process and refrain from closing the window.</p>'+
'</tr></table>'+
'<table width="100%" border="0" cellpadding="12" cellspacing="0"><form name="queryform" action="%formaction%"><tr>'+
'<td bgcolor="#FFFFFF">'+
'%input%&nbsp;<input type="submit" value="Search Publications"><br /><br />'+
'<font class="acpahelp"><p><b>Search Options:</b><br />'+
'<b>OR</b> - Conducts "OR" boolean search (any keyword). This is the default mode. Example: <i>joint or crack</i><br />'+
'<b>AND</b> - Conducts "AND" boolean search (all keywords). Example: <i>joint and crack</i><br />'+
'<b>NOT</b> - Conducts "NOT" boolean search (not these keywords). Example: <i>joint not crack</i><br />'+
'<b>*</b> Operators can also be combined. Example: <i>joint and crack not CRCP</i><br /></font><br />'+
'<font class="acpac"><a href="http://www.cement.ca/" target="_blank">CAC</a> | <a href="http://www.acpa.org/" target="_blank">ACPA</a> | <a href="http://apps.acpa.org/apps/" target="_blank">ACPA Apps</a> | <a href="http://resources.acpa.org/" target="_blank">ACPA Resources Center</a> | <a href="http://web.mit.edu/cshub/" target="_blank">MIT CSH</a> | <a href="ACPA DISTRIBUTION LICENSING AGREEMENT.pdf" target="_blank">ACPA Licensing Agreement</a></font>'+
'</td></tr></form><td align="right"><a href="http://www.adobe.com/products/acrobat/readstep2.html" target="_blank"><img src="./acpa/adobe.gif" border="0"/></a>'+
'</td></table>';


var TopResultTemplate =
'<table width="100%" border="0" cellpadding="12" cellspacing="0"><form name="queryform" action="%formaction%"><tr>'+
'<td bgcolor="#FFFFFF">'+
'%input%&nbsp;<input type="submit" value="New Search">'+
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
'%input%&nbsp;<input type="submit" value="New Search"><br /><br />'+
'<font class="acpahelp"><p><b>Search Options:</b><br />'+
'<b>OR</b> - Conducts "OR" boolean search (any keyword). This is the default mode. Example: <i>joint or crack</i><br />'+
'<b>AND</b> - Conducts "AND" boolean search (all keywords). Example: <i>joint and crack</i><br />'+
'<b>NOT</b> - Conducts "NOT" boolean search (not these keywords). Example: <i>joint not crack</i><br />'+
'<b>*</b> Operators can also be combined. Example: <i>joint and crack not CRCP</i><br /></font><br />'+
'<font class="acpac"><a href="searche.html">English Search Home</a> | <a href="http://www.cement.ca/" target="_blank">CAC</a> | <a href="http://www.acpa.org/" target="_blank">ACPA</a> | <a href="http://apps.acpa.org/apps/" target="_blank">ACPA Apps</a> | <a href="http://resources.acpa.org/" target="_blank">ACPA Resources Center</a> | <a href="http://web.mit.edu/cshub/" target="_blank">MIT CSH</a> | <a href="ACPA DISTRIBUTION LICENSING AGREEMENT.pdf" target="_blank">ACPA Licensing Agreement</a></font>'+
'</td></tr></form></table>';
